import React, {useEffect, useState} from 'react'
import {fetchUpcomingMovies} from '../api/tmdb'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

const UpcomingMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchUpcomingMovies(page).then(data => {
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 1)
    })
  }, [page])

  return (
    <div className="page-container">
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}

export default UpcomingMovies
