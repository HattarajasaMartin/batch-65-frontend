import { useRef, type ChangeEvent, type KeyboardEvent } from 'react'

interface SearchBarProps {
  value: string
  onChange: (val: string) => void
  isLoading: boolean
  resultCount?: number
}

export function SearchBar({ value, onChange, isLoading, resultCount }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') { onChange(''); inputRef.current?.blur() }
  }

  const handleClear = () => { onChange(''); inputRef.current?.focus() }

  return (
    <div className="w-full">
      <div className="relative group">
        {/* Search / spinner icon */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-muted)] transition-colors group-focus-within:text-[var(--color-accent)]">
          {isLoading ? (
            <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10" stroke="var(--color-accent)" />
              <circle cx="12" cy="12" r="10" stroke="var(--color-border)" strokeWidth={2} fill="none" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Cari produk… (cth: laptop, headphone, watch)"
          autoComplete="off"
          spellCheck="false"
          className="w-full pl-14 pr-14 py-5 bg-white border border-[var(--color-border)] rounded-2xl font-body text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)] outline-none transition-all duration-200 focus:border-[var(--color-accent)] focus:shadow-[0_0_0_3px_rgba(200,68,10,0.08)] hover:border-[var(--color-muted)]"
        />

        {/* Clear / ESC */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2">
          {value ? (
            <button onClick={handleClear} className="w-7 h-7 flex items-center justify-center rounded-full bg-[var(--color-tag)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-all duration-150 cursor-pointer" aria-label="Hapus">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-2 py-1 rounded-md bg-[var(--color-tag)] text-[var(--color-muted)] text-xs font-body border border-[var(--color-border)]">esc</kbd>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between mt-3 px-1 min-h-[20px]">
        <p className="text-sm font-body text-[var(--color-muted)]">
          {isLoading && (
            <span className="flex items-center gap-1.5">
              <span className="flex gap-0.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-[var(--color-accent)] inline-block"
                    style={{ animation: 'pulse-dot 1.2s ease-in-out infinite', animationDelay: `${i * 0.2}s` }} />
                ))}
              </span>
              Mencari produk...
            </span>
          )}
          {!isLoading && value && resultCount !== undefined && resultCount > 0 && (
            <span>Ditemukan <strong className="text-[var(--color-ink)]">{resultCount}</strong> produk untuk "<em>{value}</em>"</span>
          )}
          {!isLoading && !value && (
            <span>Ketik untuk mencari — pencarian otomatis setelah berhenti mengetik</span>
          )}
        </p>
        {value && (
          <span className="text-xs font-body text-[var(--color-border)] border border-[var(--color-border)] rounded-full px-2.5 py-0.5 shrink-0 ml-4">
            debounce 600ms
          </span>
        )}
      </div>
    </div>
  )
}