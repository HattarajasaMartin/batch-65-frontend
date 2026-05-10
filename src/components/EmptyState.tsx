const SUGGESTIONS = ['laptop', 'headphone', 'smartphone', 'watch', 'camera', 'keyboard']

export function EmptyState({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="relative w-28 h-28 mb-8">
        <div className="absolute inset-0 rounded-full bg-[var(--color-tag)] border-2 border-dashed border-[var(--color-border)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-12 h-12 text-[var(--color-border)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            <path strokeLinecap="round" d="M8 11h6M11 8v6" opacity={0.4} />
          </svg>
        </div>
      </div>
      <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-2">Produk tidak ditemukan</h3>
      <p className="font-body text-[var(--color-muted)] text-sm mb-1 max-w-xs leading-relaxed">
        Tidak ada produk yang cocok dengan <span className="font-semibold text-[var(--color-ink)]">"{query}"</span>.
      </p>
      <p className="font-body text-[var(--color-muted)] text-sm mb-8">Coba gunakan kata kunci yang berbeda.</p>
      <div>
        <p className="text-xs font-body uppercase tracking-widest text-[var(--color-border)] mb-3">Coba cari</p>
        <div className="flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <span key={s} className="px-4 py-1.5 rounded-full border border-[var(--color-border)] bg-white text-sm font-body text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-150 cursor-default">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}