#!/usr/bin/env python3
"""gen_ultra_batch.py — Sinh ảnh theo lô xoay vòng đa tài khoản Gemini Web (0 tab Chrome),
tự động smart-crop/resize đúng WxH của từng template slot và xuất WebP tối ưu.
"""
import argparse
import asyncio
import json
import os
import sys
import time
from pathlib import Path
from PIL import Image, ImageOps

BOS_LAB = Path(r"D:\Claude data\projects\bos_lab")
sys.path.insert(0, str(BOS_LAB / "_shared"))

ROOT = Path(r"D:\Claude data\work\2026-12_freebuff-demo-showcase")
TOP20 = ROOT / "top20_vi"
RAW_DIR = ROOT / "ultra_raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)
LOG_PATH = TOP20 / "_assets_log.jsonl"

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass


def _aspect_hint(w: int, h: int) -> str:
    r = w / h if h else 1.5
    if r >= 1.45:
        return "Tỉ lệ khung hình ngang 3:2 (wide horizontal landscape)."
    if r <= 0.78:
        return "Tỉ lệ khung hình dọc 2:3 (vertical portrait)."
    return "Tỉ lệ khung hình vuông 1:1 (square)."


def _smart_fit_webp(src_path: Path, dst_path: Path, target_w: int, target_h: int, quality: int = 84) -> tuple[int, int, int]:
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGB")
        centering = (0.5, 0.25) if target_h > target_w else (0.5, 0.45)
        fitted = ImageOps.fit(im, (target_w, target_h), method=Image.Resampling.LANCZOS, centering=centering)
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        fitted.save(dst_path, format="WEBP", quality=quality, method=6)
    return target_w, target_h, dst_path.stat().st_size


def _make_sky_cutout(hero_webp: Path, front_webp: Path) -> bool:
    """Create transparent-sky foreground cutout from hero.webp so mountain peaks rise in front of hero headline."""
    try:
        import numpy as np
        from collections import deque
    except Exception:
        return False

    with Image.open(hero_webp) as im:
        rgba = im.convert("RGBA")
        arr = np.array(rgba)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3].astype(np.float32)

    sky_strip = rgb[: max(8, int(h * 0.06)), :, :]
    sky_mean = sky_strip.mean(axis=(0, 1))
    sky_std = sky_strip.std(axis=(0, 1)) + 14.0
    max_sky_y = int(h * 0.68)
    visited = np.zeros((h, w), dtype=np.bool_)
    is_sky = np.zeros((h, w), dtype=np.bool_)
    lum = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    top_lum = float(lum[: max(8, int(h * 0.05)), :].mean())

    q = deque()
    for x in range(w):
        q.append((0, x))
        visited[0, x] = True
        is_sky[0, x] = True

    while q:
        y, x = q.popleft()
        cur = rgb[y, x]
        for ny, nx in ((y + 1, x), (y, x - 1), (y, x + 1)):
            if ny < 0 or ny >= max_sky_y or nx < 0 or nx >= w or visited[ny, nx]:
                continue
            px = rgb[ny, nx]
            diff_local = np.abs(px - cur).max()
            diff_sky = np.linalg.norm((px - sky_mean) / np.maximum(sky_std, 22.0))
            if (diff_local < 18.0 and lum[ny, nx] > top_lum * 0.58) or (diff_sky < 2.2 and lum[ny, nx] > top_lum * 0.68):
                visited[ny, nx] = True
                is_sky[ny, nx] = True
                q.append((ny, nx))

    alpha = np.where(is_sky, 0, 255).astype(np.uint8)
    out_arr = arr.copy()
    out_arr[:, :, 3] = alpha
    Image.fromarray(out_arr, mode="RGBA").save(front_webp, format="WEBP", quality=88, method=6)
    return True


def install_real_photo(src_img: Path, slug: str, fname: str) -> dict:
    dst = TOP20 / slug / "public" / "images" / fname
    marker = RAW_DIR / f"{slug}__{Path(fname).stem}.done.json"
    target_w, target_h = 1536, 1024
    if dst.exists():
        with Image.open(dst) as im:
            target_w, target_h = im.size
    w, h, sz = _smart_fit_webp(src_img, dst, target_w, target_h, quality=85)
    rec = {"slug": slug, "file": fname, "status": "ok", "source": str(src_img.name), "w": w, "h": h, "kb": round(sz / 1024, 1)}
    marker.write_text(json.dumps(rec, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[REAL] {slug}/{fname} <- {src_img.name} ({w}x{h}, {rec['kb']} KB)", flush=True)
    return rec


async def worker_loop(worker_id: int, authuser: int, queue: asyncio.Queue, exhausted: set, results: list, stagger: float, force: bool):
    from bos_core.gemini_direct import generate_image_direct

    await asyncio.sleep(worker_id * stagger)
    while True:
        try:
            job = queue.get_nowait()
        except asyncio.QueueEmpty:
            return

        slug = job["slug"]
        fname = job["file"]
        dst = TOP20 / slug / "public" / "images" / fname
        marker = RAW_DIR / f"{slug}__{Path(fname).stem}.done.json"

        if not force and marker.exists() and dst.exists():
            print(f"[SKIP] {slug}/{fname}", flush=True)
            results.append({"slug": slug, "file": fname, "status": "skipped"})
            queue.task_done()
            continue

        if authuser in exhausted:
            # Put back if another worker might still be alive
            queue.task_done()
            results.append({"slug": slug, "file": fname, "status": "failed", "error": f"u={authuser} exhausted"})
            continue

        target_w, target_h = job.get("w", 1536), job.get("h", 1024)
        if dst.exists():
            try:
                with Image.open(dst) as im:
                    target_w, target_h = im.size
            except Exception:
                pass

        aspect = _aspect_hint(target_w, target_h)
        prompt = f"Tạo hình ảnh: {aspect} {job['prompt'].strip()} Ảnh chụp thực tế sắc nét, ánh sáng tự nhiên, không có chữ hay ký hiệu trên ảnh."
        refs = [str(Path(r)) for r in job.get("refs", []) if Path(r).exists()]
        raw_out = RAW_DIR / f"{slug}__{Path(fname).stem}.png"
        t0 = time.time()
        last_err = ""
        res = {}

        for attempt in range(2):
            try:
                res = await generate_image_direct(
                    prompt,
                    image_paths=refs or None,
                    output_path=raw_out,
                    auto_remove_watermark=(authuser != 2),
                    authuser=authuser,
                    model="hydrogen-4",
                )
                if res.get("success") and res.get("master_path") and Path(res["master_path"]).exists():
                    break
                last_err = str(res.get("error", "unknown"))
                if "limit resets" in last_err.lower() or "giới hạn" in last_err.lower():
                    exhausted.add(authuser)
                    break
            except Exception as e:
                last_err = f"{type(e).__name__}: {e}"
            await asyncio.sleep(2.5)

        if not (res.get("success") and res.get("master_path") and Path(res["master_path"]).exists()):
            print(f"[FAIL u={authuser}] {slug}/{fname} ({time.time()-t0:.1f}s): {last_err[:120]}", flush=True)
            results.append({"slug": slug, "file": fname, "status": "failed", "error": last_err, "authuser": authuser})
            queue.task_done()
            continue

        w, h, sz = _smart_fit_webp(Path(res["master_path"]), dst, target_w, target_h, quality=job.get("quality", 84))
        extra = ""
        if job.get("sky_cutout_target"):
            front_dst = TOP20 / slug / "public" / "images" / job["sky_cutout_target"]
            ok_cut = _make_sky_cutout(dst, front_dst)
            extra = f" + cutout({job['sky_cutout_target']}={ok_cut})"

        rec = {
            "slug": slug,
            "file": fname,
            "status": "ok",
            "w": w,
            "h": h,
            "kb": round(sz / 1024, 1),
            "sec": round(time.time() - t0, 1),
            "authuser": authuser,
            "session_id": res.get("session_id", ""),
        }
        marker.write_text(json.dumps(rec, ensure_ascii=False, indent=2), encoding="utf-8")
        with LOG_PATH.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
        print(f"[OK u={authuser}] {slug}/{fname} -> {w}x{h} ({rec['kb']} KB, {rec['sec']}s){extra}", flush=True)
        results.append(rec)
        queue.task_done()
        await asyncio.sleep(2.0)


async def main_async(args):
    # Pre-install verified real Vietnam photography if requested
    if args.install_real:
        real_dir = ROOT / "asset_refs" / "real_vn"
        pairs = [
            (real_dir / "mapileng_hagiang.jpg", "tour-operator", "philae.webp"),
            (real_dir / "trangan_ninhbinh.jpg", "tour-operator", "felucca.webp"),
        ]
        for src, sl, fn in pairs:
            if src.exists():
                install_real_photo(src, sl, fn)

    jobs = json.loads(Path(args.spec).read_text(encoding="utf-8"))
    if args.slug:
        wanted = set(s.strip() for s in args.slug.split(",") if s.strip())
        jobs = [j for j in jobs if j["slug"] in wanted]

    authusers = [int(x.strip()) for x in args.authusers.split(",") if x.strip()]
    queue: asyncio.Queue = asyncio.Queue()
    for j in jobs:
        queue.put_nowait(j)

    print(f"=== GEMINI ROTATED BATCH START: {len(jobs)} jobs across authusers={authusers} ===", flush=True)
    exhausted: set = set()
    results: list = []
    workers = [
        asyncio.create_task(worker_loop(i, u, queue, exhausted, results, args.stagger, args.force))
        for i, u in enumerate(authusers)
    ]
    await asyncio.gather(*workers)

    ok = sum(1 for r in results if r["status"] in ("ok", "skipped"))
    fail = [r for r in results if r["status"] == "failed"]
    print(f"=== BATCH DONE: {ok}/{len(results)} ok/skipped, {len(fail)} failed ===", flush=True)
    for f in fail[:10]:
        print("  FAIL:", f, flush=True)
    return 0 if not fail else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--spec", required=True)
    ap.add_argument("--slug", default="")
    ap.add_argument("--authusers", default="0,1,3")
    ap.add_argument("--stagger", type=float, default=3.0)
    ap.add_argument("--install-real", action="store_true")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    sys.exit(asyncio.run(main_async(args)))


if __name__ == "__main__":
    main()
