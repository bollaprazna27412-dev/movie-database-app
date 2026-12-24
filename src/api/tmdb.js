const API_KEY = '387e3c6698e9ec1bcb3f8c2446200f04' // Replace with your actual TMDB API key
const BASE_URL = 'https://api.themoviedb.org/3'
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

export const fetchPopularMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const fetchTopRatedMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const fetchUpcomingMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const fetchMovieDetails = async movieId => {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`,
  )
  return res.json()
}

export const fetchMovieCredits = async movieId => {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}&language=en-US`,
  )
  return res.json()
}

export const searchMovies = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
      query,
    )}&page=${page}`,
  )
  return res.json()
}
