import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Star, Package, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'
import { products } from '@/data/products'
import { formatRupiah } from '@/lib/utils'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <p className="text-2xl font-bold text-[#1a1a2e]">Produk tidak ditemukan</p>
        <Button onClick={() => navigate('/products')}>
          <ArrowLeft className="w-4 h-4" /> Kembali ke Products
        </Button>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 gap-1 text-gray-500 hover:text-[#1a1a2e]"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </Button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid md:grid-cols-2">

            {/* Image */}
            <div className="h-80 md:h-auto overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-block bg-[#e94560]/10 text-[#e94560] text-xs font-mono font-semibold px-3 py-1 rounded-full">
                  {product.category}
                </span>

                <h1 className="text-3xl font-extrabold text-[#1a1a2e] leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-200 fill-gray-200'
                      }`}
                    />
                  ))}
                  <span className="text-gray-400 text-sm font-mono ml-1">
                    {product.rating} / 5.0
                  </span>
                </div>

                <p className="text-gray-500 leading-relaxed text-sm">
                  {product.description}
                </p>

                <div className="flex items-center gap-2 text-sm">
                  {product.stock > 10 ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Package className="w-4 h-4 text-orange-400" />
                  )}
                  <span className="text-gray-500">
                    Stok:{' '}
                    <strong className={product.stock > 10 ? 'text-green-600' : 'text-orange-500'}>
                      {product.stock} unit tersedia
                    </strong>
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[#e94560] font-extrabold text-4xl mb-6">
                  {formatRupiah(product.price)}
                </p>
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="flex-1 gap-2"
                    onClick={() => {
                      addToCart(product)
                      navigate('/cart')
                    }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Beli Sekarang
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => addToCart(product)}
                    title="Tambah ke keranjang"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}