import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, LayoutDashboard, ShoppingBag, User } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

const navLinks = [
  { to: '/products', label: 'Products', icon: ShoppingBag },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0f172a] border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/products" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#6366f1] rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-extrabold text-lg tracking-tight">
            Product<span className="text-[#6366f1]">Hub</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to}>
              <Button
                variant="ghost"
                size="sm"
                className={`${
                  location.pathname === to
                    ? 'text-[#6366f1] bg-white/10'
                    : 'text-white hover:text-[#6366f1] hover:bg-white/10'
                }`}
              >
                {label}
              </Button>
            </Link>
          ))}

          {isAuthenticated && (
            <Link to="/dashboard">
              <Button
                variant="ghost"
                size="sm"
                className={`${
                  location.pathname === '/dashboard'
                    ? 'text-[#6366f1] bg-white/10'
                    : 'text-white hover:text-[#6366f1] hover:bg-white/10'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-2 ml-2">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <User className="w-3.5 h-3.5 text-[#6366f1]" />
                <span className="text-white text-xs font-mono">{user?.username}</span>
              </div>
              <Button
                size="sm"
                variant="destructive"
                className="gap-1"
                onClick={handleLogout}
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </Button>
            </div>
          ) : (
            <Link to="/login" className="ml-2">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}