import React, {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {fetchMovieDetails, fetchMovieCredits, IMAGE_BASE_URL} from '../api/tmdb'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    fetchMovieDetails(id).then(setMovie)
    fetchMovieCredits(id).then(data => setCast(data.cast || []))
  }, [id])

  if (!movie) return <p className="loading">Loading...</p>

  return (
    <div className="details-container">
      <div className="movie-details-section">
        <img
          src={
            movie.poster_path
              ? `${IMAGE_BASE_URL}${movie.poster_path}`
              : 'https://placeholder.com'
          }
          alt={movie.title}
        />
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p>
            <strong>Rating:</strong> {movie.vote_average?.toFixed(1)}
          </p>
          <p>
            <strong>Duration:</strong> {movie.runtime} min
          </p>
          <p>
            <strong>Genre:</strong> {movie.genres?.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <h3>Overview</h3>
          <p>{movie.overview}</p>
        </div>
      </div>

      <h2>Cast</h2>
      <div className="cast-grid">
        {cast.map(member => (
          <div key={member.cast_id || member.id} className="cast-card">
            <img
              src={
                member.profile_path
                  ? `${IMAGE_BASE_URL}${member.profile_path}`
                  : 'https://placeholder.com'
              }
              alt={member.name}
            />
            <h4>{member.name}</h4>
            <p>Character: {member.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
