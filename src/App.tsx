import { useState } from 'react'
import ProductCard from './components/ProductCard'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Nasi Uduk', price: 285000, image: 'https://tse4.mm.bing.net/th/id/OIP.ao9k-SomATFlDX4E6Ii30AHaE7?pid=Api&P=0&h=180' },
  { id: 2, name: 'Nasi Goreng', price: 175000, image: 'https://tse2.mm.bing.net/th/id/OIP.N6CzqimHY94w-4lMzFHUvAHaE8?pid=Api&P=0&h=180' },
  { id: 3, name: 'Bubur putih', price: 145000, image: 'https://id.images.search.yahoo.com/images/view;_ylt=AwrKAnx_TtFpoEc998XNQwx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2M0ZWQ2YjZmMzQxZTg1MDExNTg1Njg0Y2Q2ODIwZDc5BGdwb3MDNwRpdANiaW5n?back=https%3A%2F%2Fid.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dbubur%2Bkacang%2Bhijau%26ei%3DUTF-8%26type%3DE210ID91215G0%26fr%3Dmcafee%26fr2%3Dsa-gp-search%26tab%3Dorganic%26ri%3D7&w=612&h=408&imgurl=bandungmu.com%2Fwp-content%2Fuploads%2F2023%2F07%2FBubur-1.jpg&rurl=https%3A%2F%2Fbandungmu.com%2Ftips-mudah-membuat-bubur-kacang-hijau-yang-enak-di-rumah%2F&size=50KB&p=bubur+kacang+hijau&oid=c4ed6b6f341e85011585684cd6820d79&fr2=sa-gp-search&fr=mcafee&tt=Tips+Mudah+Membuat+Bubur+Kacang+Hijau+Yang+Enak+di+Rumah+-+bandungmu.com&b=0&ni=57&no=7&ts=&tab=organic&sigr=hqdNjRoVlEoU&sigb=5r1TaZpfZZub&sigi=goeKFVHoETM4&sigt=tK..0D3LTgJV&.crumb=.JDXaamhCzY&fr=mcafee&fr2=sa-gp-search&type=E210ID91215G0' },
  { id: 4, name: 'Woven Rattan Tray Set', price: 320000, image: 'https://images.unsplash.com/photo-1635274605638-d44babc08a4f?w=400&q=80' },
  { id: 5, name: 'Komputer Gaming 1Set', price: 95000, image: 'https://id.images.search.yahoo.com/images/view;_ylt=Awrx.LSqTNFpW_g_gQHNQwx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2EyMWJmMmY3NTVmOTVmNGY3ZDg1ZGZkNTM3N2IyZWQzBGdwb3MDMjUEaXQDYmluZw--?back=https%3A%2F%2Fid.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dkomputer%2Bgaming%2B1%2Bset%26type%3DE210ID91215G0%26fr%3Dmcafee%26fr2%3Dpiv-web%26tab%3Dorganic%26ri%3D25&w=1920&h=1080&imgurl=staticg.sportskeeda.com%2Feditor%2F2024%2F01%2F8ca85-17043540877214-1920.jpg&rurl=https%3A%2F%2Fwww.empocorp.com%2Fbreaking-news%2Fbest-gaming-pcs-at-best-buy.html&size=248KB&p=komputer+gaming+1+set&oid=a21bf2f755f95f4f7d85dfd5377b2ed3&fr2=piv-web&fr=mcafee&tt=Best+Gaming+Pcs+At+Best+Buy&b=0&ni=21&no=25&ts=&tab=organic&sigr=I3C9iMAPWJ8b&sigb=c_bbjwIH8LxB&sigi=HhZ6YT.oId6Y&sigt=Ic1bC.GF4OLs&.crumb=.JDXaamhCzY&fr=mcafee&fr2=piv-web&type=E210ID91215G0' },
  { id: 6, name: 'Minimalist Wall Clock', price: 410000, image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=400&q=80' },
  { id: 7, name: 'Stone Mortar & Pestle', price: 235000, image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&q=80' },
  { id: 8, name: 'Macramé Wall Hanging', price: 195000, image: 'https://images.unsplash.com/photo-1626196340337-a4bc9fb0e8f0?w=400&q=80' },
]

function App() {
  const [cartItems, setCartItems] = useState<Set<number>>(new Set())
  const [badgeAnim, setBadgeAnim] = useState<boolean>(false)
  const [showCart, setShowCart] = useState<boolean>(false)

  const handleToggleCart = (productId: number): void => {
    setCartItems((prev) => {
      const updated = new Set(prev)
      if (updated.has(productId)) {
        updated.delete(productId)
      } else {
        updated.add(productId)
        setBadgeAnim(true)
        setTimeout(() => setBadgeAnim(false), 400)
      }
      return updated
    })
  }

  const handleRemoveFromCart = (productId: number): void => {
    setCartItems((prev) => {
      const updated = new Set(prev)
      updated.delete(productId)
      return updated
    })
  }

  const cartCount: number = cartItems.size
  const cartProducts = PRODUCTS.filter((p) => cartItems.has(p.id))

  const totalPrice = cartProducts.reduce((acc, p) => acc + p.price, 0)
  const formattedTotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(totalPrice)

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Lumière</h1>
            <p className="text-xs text-stone-500 tracking-widest uppercase mt-0.5">Home & Living</p>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setShowCart(true)}
            className="relative flex items-center gap-2 bg-stone-900 hover:bg-stone-700 transition-colors text-white px-4 py-2.5 rounded-xl font-medium text-sm cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className={`absolute -top-2 -right-2 bg-amber-400 text-stone-900 text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${badgeAnim ? 'animate-bounce' : ''}`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <p className="text-amber-600 font-medium text-sm tracking-widest uppercase mb-2">New Collection</p>
        <h2 className="text-4xl font-bold text-stone-900 leading-tight mb-6">
          Curated for Your Space
        </h2>

        {cartCount > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-stone-800 text-sm">
                <span className="font-bold">{cartCount}</span> produk telah ditambahkan ke cart
              </p>
            </div>
            <button
              onClick={() => setCartItems(new Set())}
              className="text-xs text-stone-500 hover:text-stone-900 font-medium transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              isInCart={cartItems.has(product.id)}
              onToggleCart={() => handleToggleCart(product.id)}
            />
          ))}
        </div>
      </main>

      {/* Cart Modal */}
      {showCart && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
          onClick={() => setShowCart(false)}
        >
          <div
            className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cart Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
              <div>
                <h2 className="text-lg font-bold text-stone-900">Your Cart</h2>
                <p className="text-xs text-stone-500 mt-0.5">{cartCount} item{cartCount !== 1 ? 's' : ''}</p>
              </div>
              <button
                onClick={() => setShowCart(false)}
                className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 text-stone-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                  </div>
                  <p className="text-stone-500 text-sm">Cart kamu masih kosong</p>
                </div>
              ) : (
                cartProducts.map((product) => (
                  <div key={product.id} className="flex gap-4 items-center bg-stone-50 rounded-2xl p-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-xl shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-800 truncate">{product.name}</p>
                      <p className="text-amber-600 text-sm font-semibold mt-0.5">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveFromCart(product.id)}
                      className="w-7 h-7 bg-stone-200 hover:bg-red-100 hover:text-red-500 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartProducts.length > 0 && (
              <div className="px-6 py-5 border-t border-stone-100 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-stone-600 font-medium">Total</span>
                  <span className="text-stone-900 font-bold text-lg">{formattedTotal}</span>
                </div>
                <button className="w-full py-3 bg-stone-900 hover:bg-stone-700 text-white rounded-xl font-medium transition-all cursor-pointer active:scale-95">
                  Checkout
                </button>
                <button
                  onClick={() => setCartItems(new Set())}
                  className="w-full py-2.5 border border-stone-200 hover:bg-stone-50 text-stone-600 rounded-xl font-medium text-sm transition-all cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  )
}

export default App