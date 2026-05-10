import { useState, useEffect, useCallback, useRef } from 'react'
import type { Product, SearchState, SortOption } from '../types/product'
import { searchProducts } from '../services/productApi'

const LIMIT = 16

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const copy = [...products]
  switch (sort) {
    case 'price-asc': return copy.sort((a, b) => a.price - b.price)
    case 'price-desc': return copy.sort((a, b) => b.price - a.price)
    case 'rating': return copy.sort((a, b) => b.rating - a.rating)
    case 'discount': return copy.sort((a, b) => b.discountPercentage - a.discountPercentage)
    default: return copy
  }
}

export function useProductSearch(query: string, sort: SortOption) {
  const [state, setState] = useState<SearchState>({
    products: [],
    total: 0,
    status: 'idle',
    error: null,
  })

  const abortRef = useRef<AbortController | null>(null)

  const runSearch = useCallback(async (q: string) => {
    abortRef.current?.abort()
    abortRef.current = new AbortController()

    if (!q.trim()) {
      setState({ products: [], total: 0, status: 'idle', error: null })
      return
    }

    setState((prev) => ({ ...prev, status: 'loading', error: null }))

    try {
      const data = await searchProducts({ query: q, limit: LIMIT })
      const sorted = sortProducts(data.products, sort)
      setState({
        products: sorted,
        total: data.total,
        status: data.products.length === 0 ? 'empty' : 'success',
        error: null,
      })
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return
      setState({
        products: [],
        total: 0,
        status: 'error',
        error: err instanceof Error ? err.message : 'Terjadi kesalahan.',
      })
    }
  }, [sort])

  useEffect(() => {
    void runSearch(query)
    return () => abortRef.current?.abort()
  }, [query, runSearch])

  return { ...state, retry: () => runSearch(query) }
}