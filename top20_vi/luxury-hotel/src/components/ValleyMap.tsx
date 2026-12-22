import { cx } from '../lib/cx'

/** Bản đồ đường đồng mức cung đường QL28 từ Gia Nghĩa qua xã Đắk Som lên Tà Đùng Topview. */
export function ValleyMap({ className }: { className?: string }) {
  const contours = Array.from({ length: 9 }, (_, i) => i)
  return (
    <figure className={cx('relative overflow-hidden bg-glacier-soft', className)}>
      <svg viewBox="0 0 600 420" className="block h-auto w-full" role="img" aria-labelledby="map-t">
        <title id="map-t">Bản đồ đường đi: từ TP. Gia Nghĩa theo Quốc lộ 28 khoảng 45 phút tới xã Đắk Som, rẽ lên đồi cao là Tà Đùng Topview Homestay nhìn thẳng xuống 40 đảo xanh hồ Tà Đùng.</title>
        <g fill="none" stroke="#9fb3c0" strokeWidth="1">
          {contours.map((i) => (
            <path
              key={i}
              d={`M${-20 + i * 6} ${410 - i * 22} C ${120 + i * 10} ${360 - i * 30}, ${210 - i * 4} ${300 - i * 22}, ${330 + i * 6} ${250 - i * 18} S ${520 - i * 4} ${130 - i * 6}, ${640} ${90 - i * 8}`}
              opacity={0.35 + i * 0.06}
            />
          ))}
        </g>
        <g fill="none" stroke="#c3d1da" strokeWidth="1">
          {contours.slice(0, 5).map((i) => (
            <ellipse key={i} cx="470" cy="110" rx={30 + i * 22} ry={18 + i * 13} transform="rotate(-18 470 110)" />
          ))}
        </g>
        <path d="M20 392 C 110 370, 150 330, 210 318 S 300 300, 330 268 S 372 214, 398 196" fill="none" stroke="#3d5b70" strokeWidth="2.25" strokeDasharray="1 0" strokeLinecap="round" />
        <path d="M398 196 C 410 186, 416 172, 430 160" fill="none" stroke="#3d5b70" strokeWidth="2.25" strokeDasharray="4 5" strokeLinecap="round" />
        <circle cx="24" cy="390" r="5" fill="#1d252c" />
        <text x="36" y="380" fontFamily="'Be Vietnam Pro', sans-serif" fontSize="12" fill="#1d252c">
          TP. Gia Nghĩa · 45 phút (QL28)
        </text>
        <circle cx="398" cy="196" r="4" fill="#55616b" />
        <text x="298" y="222" fontFamily="'Be Vietnam Pro', sans-serif" fontSize="12" fill="#3a4650">
          Thôn 3, xã Đắk Som
        </text>
        <circle cx="430" cy="160" r="15" fill="#3d5b70" opacity="0.18" />
        <circle cx="430" cy="160" r="7" fill="#3d5b70" />
        <text x="444" y="152" fontFamily="Newsreader, serif" fontStyle="italic" fontSize="19" fill="#1d252c">
          Tà Đùng Topview
        </text>
        <text x="444" y="170" fontFamily="'Be Vietnam Pro', sans-serif" fontSize="11" fill="#3a4650" letterSpacing="1">
          ĐỘ CAO 800 M
        </text>
        <path d="M460 44 l10 -16 l10 16 Z" fill="#fff" stroke="#9fb3c0" />
        <text x="424" y="64" fontFamily="'Be Vietnam Pro', sans-serif" fontSize="11" fill="#3a4650">
          Hồ Tà Đùng · 40 đảo xanh
        </text>
      </svg>
    </figure>
  )
}
