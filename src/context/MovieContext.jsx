import { createContext, useContext, useState } from 'react';
import { movies as moviesData } from '../data/movies';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
    const [hoveredMovie, setHoveredMovie] = useState(null);
    const [activeMovie, setActiveMovie] = useState(null);

    const playMovie = (movie) => {
        setActiveMovie(movie);
    };

    const closeMovie = () => {
        setActiveMovie(null);
    };

    return (
        <MovieContext.Provider value={{ movies: moviesData, hoveredMovie, setHoveredMovie, activeMovie, playMovie, closeMovie }}>
            {children}
        </MovieContext.Provider>
    );
};

export const useMovie = () => {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error('useMovie must be used within a MovieProvider');
    }
    return context;
};
