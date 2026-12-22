import type { ReactNode } from 'react'

export function Spec({ label, value, icon }: { label: string; value: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="flex items-center gap-2 text-[14px] text-muted [&_svg]:size-4">
        {icon}
        {label}
      </dt>
      <dd className="text-[18px] font-medium text-ink tabular-nums">{value}</dd>
    </div>
  )
}
