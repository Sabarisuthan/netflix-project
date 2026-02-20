import { useMovie } from '../context/MovieContext';
import { MovieCard } from './MovieCard';

export const MovieGrid = () => {
    const { movies } = useMovie();

    return (
        <div className="container mx-auto px-4 py-8 z-10 relative">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter drop-shadow-2xl">
                Trending Now
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};
