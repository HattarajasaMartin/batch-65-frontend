import { Link, useNavigate } from 'react-router-dom'
import { Film, Heart, LogIn, LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Film className="h-6 w-6" /><span>MovieList</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/"><Button variant="ghost" size="sm">Home</Button></Link>
          {isAuthenticated ? (
            <>
              <Link to="/favorites">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Heart className="h-4 w-4" />Favorites
                </Button>
              </Link>
              <div className="flex items-center gap-2 pl-2 border-l border-border">
                <span className="text-sm text-muted-foreground hidden sm:flex items-center gap-1">
                  <User className="h-4 w-4" />{user?.name}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-destructive hover:text-destructive">
                  <LogOut className="h-4 w-4" /><span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost" size="sm" className="gap-1.5"><LogIn className="h-4 w-4" />Login</Button></Link>
              <Link to="/register"><Button size="sm">Register</Button></Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}