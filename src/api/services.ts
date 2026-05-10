import api from './axios'
import { AuthResponse, MoviesResponse, Movie } from '../types'

export const registerUser = (data: { name: string; email: string; password: string }) =>
  api.post<AuthResponse>('/auth/register', data)

export const loginUser = (data: { email: string; password: string }) =>
  api.post<AuthResponse>('/auth/login', data)

export const fetchMovies = (params?: { search?: string; genre?: string; page?: number; limit?: number }) =>
  api.get<MoviesResponse>('/movies', { params })

export const fetchMovieById = (id: number) =>
  api.get<{ movie: Movie }>(`/movies/${id}`)

export const fetchGenres = () =>
  api.get<{ genres: string[] }>('/movies/genres')

export const fetchFavorites = () =>
  api.get<{ favorites: Movie[] }>('/favorites')

export const addToFavorites = (movieId: number) =>
  api.post('/favorites', { movieId })

export const removeFromFavorites = (movieId: number) =>
  api.delete(`/favorites/${movieId}`)