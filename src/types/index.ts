export interface Movie {
  id: number
  title: string
  genre: string
  year: number
  rating: number
  poster: string | null
  description: string
}

export interface Genre {
  id: number
  name: string
}

export interface User {
  email: string
  name: string
  password: string
}