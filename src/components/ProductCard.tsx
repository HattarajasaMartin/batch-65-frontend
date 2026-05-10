import { useState } from 'react'

interface ProductCardProps {
  name: string
  price: number
  image: string
  isInCart: boolean
  onToggleCart: () => void
}

function ProductCard({ name, price, image, isInCart, onToggleCart }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState<boolean>(false)
  const [showModal, setShowModal] = useState<boolean>(false)

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)

  const handleCardClick = () => {
    setShowModal(true)
  }

  const handleToggleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onToggleCart()
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  return (
    <>
      {/* Card */}
      <div
        onClick={handleCardClick}
        className={`group relative bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-500 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
          isInCart ? 'ring-2 ring-amber-400 ring-offset-2' : ''
        }`}
      >
        {isInCart && (
          <div className="absolute top-3 right-3 z-10">
            <span className="bg-amber-400 text-stone-900 text-xs font-semibold px-2.5 py-1 rounded-full">
              ✓ In Cart
            </span>
          </div>
        )}

        <div className="relative h-56 bg-stone-100 overflow-hidden">
          <img
            src={image}
            alt={name}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-stone-200 animate-pulse" />
          )}
        </div>

        <div className="p-5">
          <h3 className="text-base font-semibold text-stone-800 leading-tight mb-1 line-clamp-2">
            {name}
          </h3>
          <p className="text-amber-600 font-semibold text-sm mb-4">
            {formattedPrice}
          </p>

          <button
            onClick={handleToggleClick}
            className={`w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-300 active:scale-95 cursor-pointer ${
              isInCart
                ? 'bg-amber-400 hover:bg-amber-500 text-stone-900'
                : 'bg-stone-900 hover:bg-stone-700 text-white'
            }`}
          >
            {isInCart ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add to Cart
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="relative h-72 bg-stone-100">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover"
              />
              {isInCart && (
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-400 text-stone-900 text-xs font-semibold px-3 py-1.5 rounded-full">
                    ✓ In Cart
                  </span>
                </div>
              )}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 text-stone-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <h2 className="text-xl font-bold text-stone-900 mb-1">{name}</h2>
              <p className="text-amber-600 font-semibold text-lg mb-4">{formattedPrice}</p>

              <div className="bg-stone-50 rounded-xl p-4 mb-6">
                <p className="text-stone-500 text-sm leading-relaxed">
                  Produk berkualitas tinggi yang dipilih dengan cermat untuk melengkapi
                  ruangan Anda. Dibuat dari bahan premium dengan sentuhan artisanal
                  yang memberikan keindahan dan fungsi sekaligus.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 py-2.5 px-4 rounded-xl font-medium text-sm border border-stone-200 hover:bg-stone-50 text-stone-700 transition-all cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    onToggleCart()
                    handleCloseModal()
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-medium text-sm transition-all active:scale-95 cursor-pointer ${
                    isInCart
                      ? 'bg-amber-400 hover:bg-amber-500 text-stone-900'
                      : 'bg-stone-900 hover:bg-stone-700 text-white'
                  }`}
                >
                  {isInCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ProductCard