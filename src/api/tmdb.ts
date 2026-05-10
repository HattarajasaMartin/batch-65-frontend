import axios from 'axios'
import { Movie, Genre } from '../types'

const TMDB_API_KEY = '6b9c17ba2bc1fdee472a697453969dbc'
const BASE_URL = 'https://api.themoviedb.org/3'

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: TMDB_API_KEY, language: 'en-US' },
})

const mapMovie = (m: any): Movie => ({
  id: m.id,
  title: m.title,
  genre: m.genres?.[0]?.name ?? m.genre_ids?.[0]?.toString() ?? 'Unknown',
  year: m.release_date ? parseInt(m.release_date.split('-')[0]) : 0,
  rating: parseFloat(m.vote_average?.toFixed(1)),
  poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
  description: m.overview,
})

export const getPopularMovies = async (page = 1): Promise<{ movies: Movie[], totalPages: number, total: number }> => {
  const res = await tmdb.get('/movie/popular', { params: { page } })
  return {
    movies: res.data.results.map(mapMovie),
    totalPages: Math.min(res.data.total_pages, 500),
    total: res.data.total_results,
  }
}

export const searchMovies = async (query: string, page = 1): Promise<{ movies: Movie[], totalPages: number, total: number }> => {
  const res = await tmdb.get('/search/movie', { params: { query, page } })
  return {
    movies: res.data.results.map(mapMovie),
    totalPages: Math.min(res.data.total_pages, 500),
    total: res.data.total_results,
  }
}

export const getMoviesByGenre = async (genreId: number, page = 1): Promise<{ movies: Movie[], totalPages: number, total: number }> => {
  const res = await tmdb.get('/discover/movie', {
    params: { with_genres: genreId, page, sort_by: 'popularity.desc' },
  })
  return {
    movies: res.data.results.map(mapMovie),
    totalPages: Math.min(res.data.total_pages, 500),
    total: res.data.total_results,
  }
}

export const getGenres = async (): Promise<Genre[]> => {
  const res = await tmdb.get('/genre/movie/list')
  return res.data.genres
}