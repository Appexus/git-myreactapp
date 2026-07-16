import MovieCard from "../components/MovieCard"
import '../css/Home.css'
import { fetchMovies, fetchPopularMovies } from "../services/api"
import { useState, useEffect } from "react"

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await fetchPopularMovies();
                setMovies(popularMovies);
            } catch (err) {
                console.log("Error fetching popular movies:", err);
                setError("Failed to fetch popular movies. Please try again later.");
            }
            finally {
                setLoading(false);
            }
        };
        loadPopularMovies();
    }, []);

    /* const movies = [
        { id: 1, title: "Inception", releaseDate: "2010-07-16" },
        { id: 2, title: "The Dark Knight", releaseDate: "2008-07-18" },
        { id: 3, title: "The Matrix", releaseDate: "1999-03-31" },
        { id: 4, title: "The Shawshank Redemption", releaseDate: "1994-09-23" },
        { id: 5, title: "Pulp Fiction", releaseDate: "1994-10-14" },
        { id: 6, title: "The Godfather", releaseDate: "1972-03-24" },
        { id: 7, title: "The Lord of the Rings: The Fellowship of the Ring", releaseDate: "2001-12-19" },
        { id: 8, title: "Interstellar", releaseDate: "2014-11-07" }
    ] */

    const handleSearch = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!searchQuery.trim()) return; // Prevent searching if the input is empty or only whitespace
        if (loading) return; // Prevent searching if a search is already in progress

        setLoading(true);
        try {
            const searchResults = await fetchMovies(searchQuery);
            setMovies(searchResults);
            setError(null); // Clear any previous error messages
        } catch (err) {
            console.log("Error searching for movies:", err);
            setError("Failed to search for movies. Please try again later."); // Reset error state before making a new request
        }
        finally {
            setLoading(false);
        }

        setSearchQuery(""); // Clear the search input after searching. Not really necessary, but it can be a nice touch to clear the input after a search is performed.
    }

    return (
        <div className="home"> 
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for a movie..." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.currentTarget.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>

            {loading? (
                <div className="loading">Loading popular movies...</div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie, index) => (
                        <MovieCard movie={movie} key={index} /> 
                    ))}
                </div>
            )} 
        </div>
    )
}

export default Home