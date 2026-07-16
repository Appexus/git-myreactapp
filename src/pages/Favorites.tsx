import '../css/Favorites.css'
import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'


function Favorites() {
  const {favorites} = useMovieContext()

  if (favorites){
    return (
      <div className="movie-grid">
        {favorites.map((movie: any) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
  }
  return (
    <div className="favorites-empty">
      <h2>No favorite movies yet.</h2>
        <p>Click the "Like" button on a movie to add it to your favorites.</p>
    </div>
  );
}
export default Favorites