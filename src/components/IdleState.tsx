const CATEGORIES = [
  { emoji: '💻', label: 'Laptop & PC' },
  { emoji: '📱', label: 'Smartphone' },
  { emoji: '🎧', label: 'Audio' },
  { emoji: '⌚', label: 'Smartwatch' },
  { emoji: '📷', label: 'Kamera' },
  { emoji: '🛋️', label: 'Furniture' },
  { emoji: '👟', label: 'Fashion' },
  { emoji: '💄', label: 'Beauty' },
]

export function IdleState({ onSuggest }: { onSuggest: (query: string) => void }) {
  const TRENDING = ['iPhone', 'Samsung', 'Nike', 'Perfume', 'Watch', 'Laptop']

  return (
    <div className="animate-fade-up">
      {/* Hero banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[var(--color-ink)] text-white px-10 py-16 mb-10 text-center">
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -right-12 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute top-8 right-16 w-20 h-20 rounded-full bg-[var(--color-accent)]/20" />
        <div className="relative z-10">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-white/40 mb-4">ProductFind — Pencarian Produk</p>
          <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight mb-4">
            Temukan Produk<br /><span className="text-[var(--color-accent)]">Impianmu</span>
          </h2>
          <p className="font-body text-white/50 text-base max-w-sm mx-auto leading-relaxed">
            Cari dari ribuan produk dengan pencarian real-time yang cepat dan akurat.
          </p>
        </div>
      </div>

      {/* Trending */}
      <div className="mb-10">
        <p className="font-body text-xs uppercase tracking-widest text-[var(--color-muted)] mb-4 px-1">🔥 Trending Sekarang</p>
        <div className="flex flex-wrap gap-2">
          {TRENDING.map((term) => (
            <button key={term} onClick={() => onSuggest(term)}
              className="px-5 py-2.5 rounded-full bg-white border border-[var(--color-border)] font-body text-sm text-[var(--color-ink)] font-medium hover:bg-[var(--color-ink)] hover:text-white hover:border-[var(--color-ink)] transition-all duration-150 cursor-pointer">
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <p className="font-body text-xs uppercase tracking-widest text-[var(--color-muted)] mb-4 px-1">Jelajahi Kategori</p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {CATEGORIES.map(({ emoji, label }) => (
            <button key={label} onClick={() => onSuggest(label.split(' ')[0].toLowerCase())}
              className="flex flex-col items-center gap-2 p-4 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent)] hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group">
              <span className="text-2xl">{emoji}</span>
              <span className="font-body text-[10px] text-[var(--color-muted)] text-center leading-tight group-hover:text-[var(--color-accent)] transition-colors">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}