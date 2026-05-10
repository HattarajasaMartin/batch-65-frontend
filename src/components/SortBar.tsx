import type { SortOption } from '../types/product'

interface SortBarProps {
  sort: SortOption
  onSortChange: (sort: SortOption) => void
  total: number
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevansi' },
  { value: 'price-asc', label: 'Harga Terendah' },
  { value: 'price-desc', label: 'Harga Tertinggi' },
  { value: 'rating', label: 'Rating Terbaik' },
  { value: 'discount', label: 'Diskon Terbesar' },
]

export function SortBar({ sort, onSortChange, total }: SortBarProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-[var(--color-border)]">
      <p className="font-body text-sm text-[var(--color-muted)] shrink-0">
        <span className="font-semibold text-[var(--color-ink)]">{total}</span> hasil
      </p>
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs text-[var(--color-muted)] font-body shrink-0">Urutkan:</span>
        <div className="flex gap-1.5 flex-nowrap">
          {SORT_OPTIONS.map((opt) => (
            <button key={opt.value} onClick={() => onSortChange(opt.value)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-all duration-150 cursor-pointer whitespace-nowrap ${
                sort === opt.value
                  ? 'bg-[var(--color-ink)] text-white border-[var(--color-ink)]'
                  : 'bg-white text-[var(--color-muted)] border-[var(--color-border)] hover:border-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}