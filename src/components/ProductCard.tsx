import type { Product } from '../types/product'
import { formatPrice, discountedPrice, truncate, stockBadgeStyle, formatCategory } from '../utils/formatters'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const finalPrice = discountedPrice(product.price, product.discountPercentage)
  const hasDiscount = product.discountPercentage >= 1

  return (
    <article className="product-card group bg-white border border-[var(--color-border)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square bg-[var(--color-paper)] overflow-hidden">
        <img src={product.thumbnail} alt={product.title} loading="lazy"
          className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = `https://placehold.co/300x300/f0ebe3/8a8680?text=${encodeURIComponent(product.title.slice(0, 10))}` }}
        />
        {hasDiscount && (
          <div className="absolute top-3 left-3 bg-[var(--color-accent)] text-white text-xs font-body font-semibold px-2.5 py-1 rounded-full">
            −{Math.round(product.discountPercentage)}%
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm border border-[var(--color-border)] text-[var(--color-muted)] text-xs font-body px-2.5 py-1 rounded-full">
          {formatCategory(product.category)}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {product.brand && (
          <p className="text-[11px] font-body font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-1">{product.brand}</p>
        )}
        <h3 className="font-display text-base font-semibold text-[var(--color-ink)] leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors duration-150">
          {truncate(product.title, 52)}
        </h3>
        <p className="text-xs font-body text-[var(--color-muted)] leading-relaxed mb-3 flex-1">
          {truncate(product.description, 80)}
        </p>

        {/* Stars */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className={`w-3 h-3 ${star <= Math.round(product.rating) ? 'text-amber-400' : 'text-[var(--color-border)]'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs font-body text-[var(--color-muted)]">{product.rating.toFixed(1)} · {product.stock} stok</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between gap-2 pt-3 border-t border-[var(--color-border)]">
          <div>
            <p className="font-display text-lg font-bold text-[var(--color-ink)]">{formatPrice(finalPrice)}</p>
            {hasDiscount && <p className="text-xs font-body text-[var(--color-muted)] line-through">{formatPrice(product.price)}</p>}
          </div>
          <span className={`text-[10px] font-body font-medium px-2 py-1 rounded-full border shrink-0 ${stockBadgeStyle(product.availabilityStatus)}`}>
            {product.availabilityStatus}
          </span>
        </div>
      </div>
    </article>
  )
}