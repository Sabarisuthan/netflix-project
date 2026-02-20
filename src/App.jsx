import { AnimatePresence, motion } from 'framer-motion';
import { MovieProvider, useMovie } from './context/MovieContext';
import { MovieGrid } from './components/MovieGrid';
import { MovieRow } from './components/MovieRow';
import { Top10Row } from './components/Top10Row';
import { VideoPlayer } from './components/VideoPlayer';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

const AppContent = () => {
  const { movies, hoveredMovie, activeMovie, closeMovie } = useMovie();
  const [heroIndex, setHeroIndex] = useState(0);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % movies.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [movies.length]);

  useEffect(() => {
    let timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    if (activeMovie) {
      window.addEventListener('mousemove', handleMouseMove);
      setShowControls(true);
      timeout = setTimeout(() => setShowControls(false), 3000);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeout);
    };
  }, [activeMovie]);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative font-sans selection:bg-red-600 selection:text-white">
      {/* Background Video Layer */}
      <AnimatePresence>
        {hoveredMovie && !activeMovie && (
          <motion.div
            key={hoveredMovie.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-0 pointer-events-none"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
            <VideoPlayer
              src={hoveredMovie.videoUrl}
              poster={hoveredMovie.poster}
              isBackground
              className="w-full h-full object-cover scale-105"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Content */}
      <AnimatePresence mode="wait">
        {!activeMovie && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <Navbar />

            {/* Hero Section */}
            {movies.length > 0 && (
              <Hero key={movies[heroIndex].id} movie={movies[heroIndex]} />
            )}

            {/* Top 10 Ranked Row */}
            <div className="relative z-20 -mt-20 md:-mt-32 pl-4 md:pl-12 pb-8">
              <Top10Row movies={movies} />
            </div>

            {/* Trending Slider */}
            <div className="relative z-10 pl-4 md:pl-12 pb-12 pt-8">
              <MovieRow title="Trending Now" movies={movies} />
            </div>

            {/* Main Grid */}
            <div className="relative z-10 pl-4 md:pl-12 pb-10 pt-4">
              <MovieGrid />
            </div>

            {/* Footer */}
            <div className="relative z-10 bg-black">
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Player */}
      <AnimatePresence>
        {activeMovie && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <VideoPlayer
              src={activeMovie.videoUrl}
              className="w-full h-full"
              autoPlay
            />

            {/* Back Button Overlay */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: showControls ? 1 : 0, x: showControls ? 0 : -20 }}
              transition={{ duration: 0.3 }}
              onClick={closeMovie}
              className="absolute top-8 left-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md border border-white/10 z-50 group transition-all"
            >
              <ArrowLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <MovieProvider>
      <AppContent />
    </MovieProvider>
  );
}
