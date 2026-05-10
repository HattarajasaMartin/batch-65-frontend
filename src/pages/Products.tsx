import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Star, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'
import { products } from '@/data/products'
import { formatRupiah } from '@/lib/utils'

const categories = ['All', 'Electronics', 'Fashion']

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { addToCart } = useCart()

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter(p => p.category === activeCategory)

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1a1a2e] py-14 px-4 text-center text-white">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Semua Produk</h1>
        <p className="text-gray-400 text-sm">Pilih dari koleksi terbaik kami</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
          <span className="ml-auto text-sm text-gray-400 self-center font-mono">
            {filtered.length} produk
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52 shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#1a1a2e]/90 text-white text-xs font-mono px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {product.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-1 text-sm mb-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-500 font-mono text-xs">{product.rating}</span>
                </div>
                <h3 className="font-bold text-[#1a1a2e] text-lg mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed flex-1">
                  {product.description}
                </p>
                <p className="text-[#e94560] font-extrabold text-xl mb-4">
                  {formatRupiah(product.price)}
                </p>
                <div className="flex gap-2">
                  <Link to={`/products/${product.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full gap-1">
                      <Eye className="w-4 h-4" /> Detail
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart className="w-4 h-4" /> Tambah
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}