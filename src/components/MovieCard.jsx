import { motion } from 'framer-motion';
import { useState } from 'react';
import { useMovie } from '../context/MovieContext';
import { cn } from '../utils/cn';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

export const MovieCard = ({ movie }) => {
    const { setHoveredMovie, playMovie } = useMovie();
    const [isHovered, setIsHovered] = useState(false);

    // Mock data for rich details
    const matchPercent = Math.floor(Math.random() * 20 + 80); // 80-99%
    const duration = ["1h 55m", "2h 10m", "1h 45m", "2h 30m"][movie.id % 4] || "2h 5m";

    return (
        <motion.div
            className="relative aspect-video rounded-md overflow-hidden cursor-pointer group shadow-lg ring-1 ring-white/10"
            style={{ willChange: "transform, z-index" }}
            whileHover={{ scale: 1.15, zIndex: 50 }}
            transition={{ type: "tween", ease: "easeOut", duration: 0.25, delay: 0.05 }}
            onMouseEnter={() => {
                setHoveredMovie(movie);
                setIsHovered(true);
            }}
            onMouseLeave={() => {
                setHoveredMovie(null);
                setIsHovered(false);
            }}
            onClick={() => playMovie(movie)}
        >
            <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-300"
                style={{ willChange: "transform" }}
                loading="lazy"
            />

            {/* The rich hover details layer */}
            <div className={cn(
                "absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-zinc-900 via-zinc-900/95 to-transparent flex flex-col justify-end px-3 pb-3 space-y-2 transition-opacity duration-300",
                isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
            )}>
                {/* Action Buttons */}
                <div className="flex items-center justify-between w-full mt-4">
                    <div className="flex items-center gap-1.5 md:gap-2">
                        <button
                            onClick={(e) => { e.stopPropagation(); playMovie(movie); }}
                            className="w-7 h-7 md:w-9 md:h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-300 transition shadow-md"
                        >
                            <Play className="w-3.5 h-3.5 md:w-4 md:h-4 text-black fill-current translate-x-0.5" />
                        </button>
                        <button className="w-7 h-7 md:w-9 md:h-9 bg-zinc-800/80 border-[1px] border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition shadow-md">
                            <Plus className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" />
                        </button>
                        <button className="w-7 h-7 md:w-9 md:h-9 bg-zinc-800/80 border-[1px] border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition shadow-md">
                            <ThumbsUp className="w-3 h-3 md:w-4 md:h-4 text-white" />
                        </button>
                    </div>
                    <button className="w-7 h-7 md:w-9 md:h-9 bg-zinc-800/80 border-[1px] border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition shadow-md">
                        <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" />
                    </button>
                </div>

                {/* Meta Data */}
                <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold pt-1">
                    <span className="text-green-500 drop-shadow-sm">{matchPercent}% Match</span>
                    <span className="border border-zinc-500 px-1 text-zinc-300 text-[8px] md:text-[10px] rounded-sm bg-zinc-800/50">TV-MA</span>
                    <span className="text-zinc-200 drop-shadow-sm">{duration}</span>
                    <span className="border border-zinc-500 rounded-sm px-1 text-[8px] text-zinc-300 bg-zinc-800/50">HD</span>
                </div>

                {/* Genres */}
                <div className="flex items-center gap-1.5 text-[8px] md:text-[10px] text-zinc-400 font-semibold drop-shadow-sm pb-1">
                    <span className="text-zinc-200">{movie.genre}</span>
                    <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
                    <span>Action</span>
                    <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
                    <span>Exciting</span>
                </div>
            </div>

            {/* Badges - Hidden on hover */}
            <div className={cn("transition-opacity duration-300", isHovered ? "opacity-0" : "opacity-100")}>
                <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                    Recently added
                </div>
                {movie.id <= 3 && (
                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-1.5 py-0.5 border border-white/20 rounded-sm">
                        TOP 10
                    </div>
                )}
            </div>

            {/* Base overlay for default state */}
            {!isHovered && (
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-2 md:p-3 pointer-events-none">
                    <h3 className="text-white font-bold text-xs md:text-sm truncate drop-shadow-md">{movie.title}</h3>
                </div>
            )}
        </motion.div>
    );
};
