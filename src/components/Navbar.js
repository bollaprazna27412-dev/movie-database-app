import React, {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const history = useHistory()

  const handleSearch = e => {
    e.preventDefault()
    if (query.trim()) {
      history.push(`/search?query=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <h1>movieDB</h1>
      </Link>
      <div className="nav-links">
        <Link to="/">
          <h1>Popular</h1>
        </Link>
        <Link to="/top-rated">
          <h1>Top Rated</h1>
        </Link>
        <Link to="/upcoming">
          <h1>Upcoming</h1>
        </Link>
      </div>
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Movie Name"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
