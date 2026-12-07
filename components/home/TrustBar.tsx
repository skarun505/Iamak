const BRANDS = [
  'UNext Learning (Manipal Group)',
  'Moshi Moshi',
  'RUAS Ramaiah University',
  'Bhima Jewellery',
  'Green Nest Properties',
  'Boba Bhai QSR',
  'Check My Car UAE',
  'Fun World Theme Park',
  'iLife Smart Robotics',
  'SBC Earthfullness',
  "Patrick's Edu Care",
  'Triomentor Edu Services',
  'NP Ventures',
]

export default function TrustBar() {
  return (
    <section className="py-5 sm:py-7 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
          <div className="shrink-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-accent bg-blue-50 px-2.5 py-1 rounded-full">
              56+ Brands Scaled Across India &amp; UAE
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar py-1 text-xs text-text-muted">
            {BRANDS.map((brand, idx) => (
              <span
                key={brand}
                className="whitespace-nowrap px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-text-muted hover:text-accent hover:border-blue-200 transition-colors font-medium shrink-0"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
