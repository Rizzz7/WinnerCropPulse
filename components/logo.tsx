import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2.5', className)} aria-label="CropPulse home">
      <span className="flex size-10 bg-[#F2F7F3] items-center justify-center rounded-xl p-1">
        <img src="/images/logo-mark.png" alt="" className="size-full object-contain" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-foreground">
        Crop<span className="text-primary">Pulse</span>
      </span>
    </a>
  )
}
