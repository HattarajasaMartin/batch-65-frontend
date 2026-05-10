import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { SortBar } from './components/SortBar'
import { ProductGrid } from './components/ProductGrid'
import { LoadingGrid } from './components/LoadingGrid'
import { EmptyState } from './components/EmptyState'
import { ErrorState } from './components/ErrorState'
import { IdleState } from './components/IdleState'
import { useDebounce } from './hooks/useDebounce'
import { useProductSearch } from './hooks/useProductSearch'
import type { SortOption } from './types/product'

export default function App() {
  const [inputValue, setInputValue] = useState<string>('')
  const [sort, setSort] = useState<SortOption>('relevance')

  // Debounce 600ms — API hanya dipanggil setelah user berhenti mengetik
  const debouncedQuery = useDebounce(inputValue, 600)

  const { products, total, status, error, retry } = useProductSearch(debouncedQuery, sort)

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      {/* Header sticky */}
      <header className="sticky top-0 z-50 bg-[var(--color-paper)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-6 py-4">
            <a href="/" className="shrink-0 flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-ink)] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors hidden sm:block">
                ProductFind
              </span>
            </a>
            <div className="flex-1">
              <SearchBar
                value={inputValue}
                onChange={setInputValue}
                isLoading={status === 'loading'}
                resultCount={status === 'success' ? total : undefined}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
        {status === 'idle' && <IdleState onSuggest={setInputValue} />}
        {status === 'loading' && <LoadingGrid count={8} />}
        {status === 'success' && (
          <div className="animate-fade-in">
            <SortBar sort={sort} onSortChange={setSort} total={total} />
            <div className="mt-6">
              <ProductGrid products={products} />
            </div>
            {total > products.length && (
              <p className="text-center font-body text-sm text-[var(--color-muted)] mt-10">
                Menampilkan <strong className="text-[var(--color-ink)]">{products.length}</strong> dari{' '}
                <strong className="text-[var(--color-ink)]">{total}</strong> produk
              </p>
            )}
          </div>
        )}
        {status === 'empty' && <EmptyState query={debouncedQuery} />}
        {status === 'error' && error && <ErrorState message={error} onRetry={retry} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] mt-16 py-8 text-center">
        <p className="font-body text-xs text-[var(--color-muted)]">
          Data dari{' '}
          <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline underline-offset-2">
            DummyJSON
          </a>
          {' '}· Debounced @ 600ms · Vite 7 + React 19 + TypeScript + Tailwind v4
        </p>
      </footer>
    </div>
  )
}