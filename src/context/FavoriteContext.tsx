import { createContext, useContext, useState, ReactNode } from 'react'
import { Movie } from '../types'
import { useAuth } from './AuthContext'

interface FavoriteContextType {
  favorites: Movie[]
  isFavorited: (id: number) => boolean
  toggleFavorite: (movie: Movie) => void
}

const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined)

const getFavKey = (email: string) => `favorites_${email}`

export function FavoriteProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()

  const loadFavorites = (): Movie[] => {
    if (!user) return []
    const stored = localStorage.getItem(getFavKey(user.email))
    return stored ? JSON.parse(stored) : []
  }

  const [favorites, setFavorites] = useState<Movie[]>(loadFavorites)

  const saveFavorites = (favs: Movie[]) => {
    if (!user) return
    localStorage.setItem(getFavKey(user.email), JSON.stringify(favs))
    setFavorites(favs)
  }

  const isFavorited = (id: number) => favorites.some(f => f.id === id)

  const toggleFavorite = (movie: Movie) => {
    if (isFavorited(movie.id)) {
      saveFavorites(favorites.filter(f => f.id !== movie.id))
    } else {
      saveFavorites([...favorites, movie])
    }
  }

  return (
    <FavoriteContext.Provider value={{ favorites, isFavorited, toggleFavorite }}>
      {children}
    </FavoriteContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoriteContext)
  if (!ctx) throw new Error('useFavorites must be inside FavoriteProvider')
  return ctx
}