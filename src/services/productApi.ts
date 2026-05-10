import type { ProductsResponse } from '../types/product'

const BASE_URL = 'https://dummyjson.com'

export interface FetchProductsParams {
  query: string
  limit?: number
  skip?: number
}

export async function searchProducts({
  query,
  limit = 20,
  skip = 0,
}: FetchProductsParams): Promise<ProductsResponse> {
  const trimmed = query.trim()
  const url = trimmed
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(trimmed)}&limit=${limit}&skip=${skip}`
    : `${BASE_URL}/products?limit=${limit}&skip=${skip}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(
      res.status === 429
        ? 'Terlalu banyak permintaan. Coba lagi sebentar.'
        : `Gagal mengambil data produk (Error ${res.status})`
    )
  }
  return res.json() as Promise<ProductsResponse>
}