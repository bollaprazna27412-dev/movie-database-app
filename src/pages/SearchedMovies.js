import React, {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {searchMovies} from '../api/tmdb'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

const SearchedMovies = () => {
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const query = queryParams.get('query') || ''

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [query])

  useEffect(() => {
    if (query) {
      searchMovies(query, page).then(data => {
        setMovies(data.results || [])
        setTotalPages(data.total_pages || 1)
      })
    }
  }, [query, page])

  return (
    <div className="page-container">
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {movies.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}

export default SearchedMovies
