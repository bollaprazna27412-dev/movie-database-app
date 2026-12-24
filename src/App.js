import React from 'react'
import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import MovieDetails from './pages/MovieDetails'
import SearchedMovies from './pages/SearchedMovies'
import './App.css'

const App = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" component={PopularMovies} />
      <Route exact path="/top-rated" component={TopRatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/movie/:id" component={MovieDetails} />
      <Route exact path="/search" component={SearchedMovies} />
    </Switch>
  </>
)

export default App
