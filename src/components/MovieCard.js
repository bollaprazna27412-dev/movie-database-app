import React from 'react'
import {useHistory} from 'react-router-dom'
import {IMAGE_BASE_URL} from '../api/tmdb'

const MovieCard = ({movie}) => {
  const history = useHistory()

  return (
    <div className="movie-card">
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : 'https://placeholder.com'
        }
        alt={movie.title}
      />
      <h3>{movie.title}</h3>
      <p>{movie.vote_average}</p>
      <button
        type="button"
        onClick={() => history.push(`/movie/${movie.id}`)}
      >
        View Details
      </button>
    </div>
  )
}

export default MovieCard

