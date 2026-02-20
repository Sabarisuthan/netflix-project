import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';

export const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="space-y-4 mb-8 px-4 md:px-12 group">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h2>
            <div className="relative">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 p-2 hidden group-hover:flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 h-full w-12"
                >
                    <ChevronLeft className="text-white w-8 h-8" />
                </button>

                <div
                    ref={rowRef}
                    className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth pb-4 px-2 -mx-2 items-center"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {movies.map((movie) => (
                        <div key={movie.id} className="w-[200px] md:w-[280px] flex-none snap-center">
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>

                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 p-2 hidden group-hover:flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 h-full w-12"
                >
                    <ChevronRight className="text-white w-8 h-8" />
                </button>
            </div>
        </div>
    );
};
