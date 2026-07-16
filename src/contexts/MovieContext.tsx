import {createContext, useState, useContext, useEffect} from 'react';

const MovieContext = createContext<any>(null);

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }: { children: React.ReactNode }) => {
    const [favorites, setFavorites] = useState<any[]>([]);
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const storedFavorites = localStorage.getItem('favorites');
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites))
    }, [])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addtoFavorites = (movie: any) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId: number) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorite = (movieId: number) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        movies,
        loading,
        error,
        addtoFavorites,
        removeFromFavorites,
        isFavorite,
        setFavorites, setMovies, setLoading, setError
    }

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};

export const useMovies = () => {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error("useMovies must be used within a MovieProvider");
    }
    return context;
};