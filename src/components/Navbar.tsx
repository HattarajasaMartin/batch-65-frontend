import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, Store } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
]

export default function Navbar() {
  const location = useLocation()
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a2e] border-b border-white/10 shadow-lg backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Store className="text-[#e94560] w-6 h-6 transition-transform group-hover:scale-110" />
          <span className="text-white font-extrabold text-xl tracking-tight">
            NEXO<span className="text-[#e94560]">SHOP</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to}>
              <Button
                variant="ghost"
                size="sm"
                className={`transition-colors ${
                  location.pathname === to
                    ? 'text-[#e94560] bg-white/10'
                    : 'text-white hover:text-[#e94560] hover:bg-white/10'
                }`}
              >
                {label}
              </Button>
            </Link>
          ))}

          {/* Cart */}
          <Link to="/cart" className="ml-2">
            <Button
              variant="outline"
              size="sm"
              className="relative border-white/30 text-white hover:bg-[#e94560] hover:border-[#e94560] hover:text-white"
            >
              <ShoppingCart className="w-4 h-4" />
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#e94560] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}