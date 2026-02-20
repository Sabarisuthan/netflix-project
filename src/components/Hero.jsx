import { Play, Info } from 'lucide-react';
import { VideoPlayer } from './VideoPlayer';
import { useMovie } from '../context/MovieContext';
import { motion } from 'framer-motion';

export const Hero = ({ movie }) => {
    const { playMovie } = useMovie();

    if (!movie) return null;

    return (
        <div className="relative h-[56.25vw] w-full mb-10 overflow-hidden">
            {/* Background Video */}
            <motion.div
                key={movie.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute top-0 left-0 w-full h-full -z-10"
            >
                <VideoPlayer
                    src={movie.videoUrl}
                    poster={movie.poster}
                    isBackground
                    className="w-full h-full object-cover brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
            </motion.div>

            {/* Content */}
            <div className="absolute top-[30%] left-4 md:left-12 max-w-2xl space-y-4 z-20">
                {/* Title - using text for now, could be an image logo */}
                <motion.h1
                    key={movie.title}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl tracking-tighter"
                >
                    {movie.title}
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-4 text-white text-sm font-medium drop-shadow-md"
                >
                    <span className="text-green-400 font-bold">98% Match</span>
                    <span className="text-gray-300">2026</span>
                    <span className="border border-gray-500 px-1 text-xs">A</span>
                    <span>{movie.genre}</span>
                </motion.div>

                <motion.p
                    key={movie.description}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-white text-lg md:text-xl drop-shadow-md line-clamp-3 md:line-clamp-none font-medium"
                >
                    {movie.description}
                </motion.p>

                <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex items-center gap-4 mt-8"
                >
                    <button
                        onClick={() => playMovie(movie)}
                        className="flex items-center gap-2 bg-white text-black px-8 py-2 md:py-3 rounded font-bold hover:bg-white/90 transition-colors"
                    >
                        <Play className="fill-black w-6 h-6" />
                        Play
                    </button>
                    <button className="flex items-center gap-2 bg-gray-500/70 text-white px-8 py-2 md:py-3 rounded font-bold hover:bg-gray-500/50 transition-colors backdrop-blur-md">
                        <Info className="w-6 h-6" />
                        More Info
                    </button>
                </motion.div>
            </div>
        </div>
    );
};
