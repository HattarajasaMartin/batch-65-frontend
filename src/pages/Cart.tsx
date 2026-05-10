import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'
import { formatRupiah } from '@/lib/utils'

export default function Cart() {
  const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-6 px-4">
        <ShoppingBag className="w-24 h-24 text-gray-200" />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-2">Keranjang Kosong</h2>
          <p className="text-gray-400 mb-6 text-sm">Belum ada produk yang ditambahkan.</p>
          <Link to="/products">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Mulai Belanja
            </Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-[#1a1a2e] tracking-tight">
            Keranjang Belanja
          </h1>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-400 hover:text-red-600 hover:bg-red-50 gap-1"
            onClick={clearCart}
          >
            <Trash2 className="w-4 h-4" /> Kosongkan
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#1a1a2e] truncate">{item.name}</h3>
                  <p className="text-[#e94560] font-bold mt-0.5 text-sm">
                    {formatRupiah(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-mono font-bold w-6 text-center text-sm">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                    <span className="text-gray-400 text-xs font-mono ml-1">
                      = {formatRupiah(item.price * item.quantity)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-7 h-7 text-red-400 hover:text-red-600 ml-auto"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-fit sticky top-20">
            <h2 className="font-bold text-[#1a1a2e] text-lg mb-5">Ringkasan Order</h2>
            <div className="space-y-3 text-sm text-gray-500 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-[#1a1a2e]">{formatRupiah(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Ongkos Kirim</span>
                <span className="text-green-500 font-semibold">GRATIS</span>
              </div>
            </div>
            <div className="border-t border-dashed pt-4 flex justify-between font-extrabold text-[#1a1a2e] text-lg mb-6">
              <span>Total</span>
              <span className="text-[#e94560]">{formatRupiah(totalPrice)}</span>
            </div>
            <Button size="lg" className="w-full shadow-lg shadow-[#e94560]/20">
              Checkout Sekarang
            </Button>
            <Link to="/products">
              <Button variant="ghost" size="sm" className="w-full mt-2 text-gray-400">
                Lanjut Belanja
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}