export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex bg-[#F2F7F3] rounded-2xl px-4 py-3">
            <img src="/images/logo.png" alt="CropPulse" className="h-16 w-auto" loading="lazy" />
          </span>
          <p>Agricultural Intelligence. A proposed platform.</p>
        </div>
        <p className="leading-relaxed md:max-w-sm">
          Data sources: Sentinel-2 (NDVI) and CHIRPS (rainfall). Maps and charts shown are illustrative.
        </p>
      </div>
    </footer>
  )
}
