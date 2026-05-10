import { Heart, Film } from 'lucide-react'
import MovieCard from '@/components/MovieCard'
import { useAuth } from '@/context/AuthContext'
import { useFavorites } from '@/context/FavoriteContext'

export default function Favorites() {
  const { user } = useAuth()
  const { favorites } = useFavorites()

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <Heart className="h-7 w-7 text-red-500 fill-red-500" />
          <h1 className="text-3xl font-bold">Film Favorit</h1>
        </div>
        <p className="text-muted-foreground ml-10">
          Halo, <span className="text-foreground font-medium">{user?.name}</span>! Ini daftar film favorit kamu.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-24">
          <Film className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-1">Belum ada favorit</h3>
          <p className="text-muted-foreground text-sm">Klik ikon ♥ di kartu film untuk menambahkan ke favorit</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-4">{favorites.length} film tersimpan</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {favorites.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        </>
      )}
    </div>
  )
}