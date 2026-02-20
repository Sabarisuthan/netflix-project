import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';

export const Top10Row = ({ title, movies }) => {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="space-y-4 mb-12 px-4 md:px-12 group">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                Top 10 Movies in India Today
            </h2>
            <div className="relative pt-4">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 p-2 hidden group-hover:flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 h-full w-12"
                >
                    <ChevronLeft className="text-white w-8 h-8" />
                </button>

                <div
                    ref={rowRef}
                    className="flex overflow-x-scroll hide-scrollbar scroll-smooth pb-12 pt-10 px-4 md:px-12 items-center"
                >
                    {movies.slice(0, 10).map((movie, index) => (
                        <div key={movie.id} className="w-[200px] md:w-[280px] flex-none relative flex justify-end items-center group/card transition-transform duration-300 hover:z-50">
                            {/* Giant Netflix-style hollow Rank Number */}
                            <span
                                className="absolute left-0 md:-left-2 top-1/2 -translate-y-1/2 text-[10rem] md:text-[15rem] font-bold leading-none z-0 tracking-tighter select-none"
                                style={{
                                    WebkitTextStroke: '4px #595959',
                                    color: '#000',
                                }}
                            >
                                {index + 1}
                            </span>
                            <div className="w-[130px] md:w-[170px] z-10 transition-transform duration-300 group-hover/card:scale-110 origin-center rounded-md overflow-hidden shadow-2xl">
                                <MovieCard movie={movie} />
                            </div>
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
