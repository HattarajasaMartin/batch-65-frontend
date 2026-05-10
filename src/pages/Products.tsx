import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, ShoppingCart, Search, Filter } from 'lucide-react'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import type { Product } from '@/types'
import { formatUSD } from '@/lib/utils'

const CATEGORIES = ['all', 'electronics', "men's clothing", "women's clothing", 'jewelery']

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [filtered, setFiltered] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const { data } = await axios.get<Product[]>('https://fakestoreapi.com/products')
        setProducts(data)
        setFiltered(data)
      } catch {
        setError('Gagal memuat produk. Coba lagi.')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  useEffect(() => {
    let result = products
    if (category !== 'all') {
      result = result.filter(p => p.category === category)
    }
    if (search.trim()) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    }
    setFiltered(result)
  }, [category, search, products])

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-[#0f172a] py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
            Product Catalog
          </h1>
          <p className="text-slate-400 text-sm mb-6">
            Data diambil langsung dari FakeStore API
          </p>

          {/* Search */}
          <div className="flex gap-3 flex-wrap">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari produk..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-[#6366f1] text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <Filter className="w-4 h-4 text-slate-400" />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                category === cat
                  ? 'bg-[#6366f1] text-white shadow-sm'
                  : 'bg-white text-slate-500 border border-slate-200 hover:border-[#6366f1] hover:text-[#6366f1]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-slate-400 text-xs font-mono">
            {filtered.length} produk
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 animate-pulse">
                <div className="bg-slate-200 h-48 rounded-xl mb-4" />
                <div className="bg-slate-200 h-4 rounded mb-2" />
                <div className="bg-slate-200 h-4 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-20">
            <p className="text-red-500 font-semibold">{error}</p>
            <Button className="mt-4" onClick={() => window.location.reload()}>
              Coba Lagi
            </Button>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-52 p-6 flex items-center justify-center bg-slate-50">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#0f172a]/80 text-white text-xs font-mono px-2 py-1 rounded-lg capitalize">
                    {product.category}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-slate-500 text-xs font-mono">
                      {product.rating.rate} ({product.rating.count})
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#0f172a] text-sm mb-2 line-clamp-2 flex-1">
                    {product.title}
                  </h3>
                  <p className="text-[#6366f1] font-extrabold text-lg mb-3">
                    {formatUSD(product.price)}
                  </p>
                  <Link to={`/products/${product.id}`}>
                    <Button size="sm" className="w-full gap-1">
                      <ShoppingCart className="w-4 h-4" /> Lihat Detail
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}