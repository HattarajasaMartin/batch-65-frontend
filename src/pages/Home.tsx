import { useState, useEffect, useCallback } from 'react'
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import MovieCard from '@/components/MovieCard'
import { Movie, Genre } from '@/types'
import { getPopularMovies, searchMovies, getMoviesByGenre, getGenres } from '@/api/tmdb'
import { cn } from '@/lib/utils'

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => {
    getGenres().then(setGenres)
  }, [])

  const loadMovies = useCallback(async () => {
    setLoading(true)
    try {
      let result
      if (debouncedSearch) {
        result = await searchMovies(debouncedSearch, page)
      } else if (selectedGenre) {
        result = await getMoviesByGenre(selectedGenre.id, page)
      } else {
        result = await getPopularMovies(page)
      }
      setMovies(result.movies)
      setTotalPages(result.totalPages)
      setTotal(result.total)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, selectedGenre, page])

  useEffect(() => { loadMovies() }, [loadMovies])
  useEffect(() => { setPage(1) }, [debouncedSearch, selectedGenre])

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          Discover <span className="text-primary">Movies</span>
        </h1>
        <p className="text-muted-foreground">Browse and save your favorite films</p>
      </div>

      <div className="mb-6 flex flex-col gap-4">
        <div className="relative max-w-xl mx-auto w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search movies..." value={search}
            onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <Button variant={!selectedGenre ? 'default' : 'outline'} size="sm"
            onClick={() => setSelectedGenre(null)} className="rounded-full h-7 text-xs">All</Button>
          {genres.map(g => (
            <Button key={g.id}
              variant={selectedGenre?.id === g.id ? 'default' : 'outline'} size="sm"
              onClick={() => setSelectedGenre(g)} className="rounded-full h-7 text-xs">{g.name}</Button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          {total.toLocaleString()} film ditemukan
          {selectedGenre && <span> · <Badge variant="secondary">{selectedGenre.name}</Badge></span>}
        </p>
        {loading && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
      </div>

      {loading && movies.length === 0 ? (
        <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
      ) : movies.length === 0 ? (
        <div className="text-center py-24 text-muted-foreground">
          <p className="text-4xl mb-3">🎬</p><p>Tidak ada film ditemukan</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1 || loading}>← Prev</Button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i
            return (
              <Button key={p} variant={p === page ? 'default' : 'outline'} size="sm"
                onClick={() => setPage(p)} disabled={loading}
                className={cn('w-9', p === page && 'pointer-events-none')}>{p}</Button>
            )
          })}
          <Button variant="outline" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || loading}>Next →</Button>
        </div>
      )}
    </div>
  )
}