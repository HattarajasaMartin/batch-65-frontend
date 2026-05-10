import { Heart, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Movie } from '@/types'
import { useAuth } from '@/context/AuthContext'
import { useFavorites } from '@/context/FavoriteContext'
import { cn } from '@/lib/utils'
import { useState } from 'react'

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isAuthenticated } = useAuth()
  const { isFavorited, toggleFavorite } = useFavorites()
  const [imgError, setImgError] = useState(false)
  const fav = isFavorited(movie.id)

  return (
    <Card className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        {!imgError && movie.poster ? (
          <img src={movie.poster} alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)} />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl">🎬</div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-2 left-2">
          <Badge className="gap-1 bg-black/70 text-yellow-400 border-0 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-yellow-400" />{movie.rating.toFixed(1)}
          </Badge>
        </div>

        {isAuthenticated && (
          <Button variant="ghost" size="icon"
            onClick={() => toggleFavorite(movie)}
            className={cn(
              'absolute top-2 right-2 h-8 w-8 rounded-full bg-black/70 backdrop-blur-sm hover:bg-black/90',
              fav ? 'text-red-500' : 'text-white/70 hover:text-white'
            )}>
            <Heart className={cn('h-4 w-4', fav && 'fill-red-500')} />
          </Button>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-xs text-white/80 line-clamp-3">{movie.description}</p>
        </div>
      </div>
      <CardContent className="p-3">
        <h3 className="font-semibold text-sm leading-tight line-clamp-1 mb-1">{movie.title}</h3>
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs px-2 py-0">{movie.genre}</Badge>
          <span className="text-xs text-muted-foreground">{movie.year}</span>
        </div>
      </CardContent>
    </Card>
  )
}