import '../css/MovieCard.css'
import { useMovieContext } from '../contexts/MovieContext' 

function MovieCard({ movie }: { movie: any }) {
    const { addtoFavorites, removeFromFavorites, isFavorite } = useMovieContext();
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
      e.preventDefault()
      if (favorite) removeFromFavorites(movie.id)
      else addtoFavorites(movie)
    }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={'https://image.tmdb.org/t/p/w500' + movie.poster_path} alt={movie.title} />
        <div className="movie-overlay">
            <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                Like
            </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.releaseDate?.split('-')[0]}</p> {/* cropping the release date to only show the year. The question mark is used to check if the releaseDate is defined before trying to split it. This prevents errors if the releaseDate is undefined or null. */}
      </div>
    </div>
  )
}

export default MovieCard