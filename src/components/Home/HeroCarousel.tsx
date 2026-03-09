import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTrendingMovies } from '../../services/hooks';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { HeroSkeleton } from '../shared/Skeletons';

export function HeroCarousel() {
    const { data, isLoading, error } = useTrendingMovies('day');
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-advance carousel
    useEffect(() => {
        if (!data || data.results.length === 0) return;

        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % Math.min(data.results.length, 5));
        }, 6000);

        return () => clearInterval(interval);
    }, [data]);

    if (isLoading) {
        return <HeroSkeleton />;
    }

    if (error || !data) {
        return <div className="p-8 text-center text-red-500">Failed to load trending movies</div>;
    }

    // Get top 5 movies
    const movies = data.results.slice(0, 5);
    const activeMovie = movies[activeIndex];

    if (!activeMovie) return null;

    return (
        <div className="relative w-full min-h-[85vh] lg:h-[80vh] overflow-hidden flex items-start lg:items-center justify-center pt-32 md:pt-32 lg:pt-20">
            {/* Dynamic Background Blur */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeMovie.backdrop_path}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${activeMovie.backdrop_path})`,
                    }}
                />
            </AnimatePresence>

            {/* Gradient overlays to blend with the rest of the site */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />

            {/* Main Content Area */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">

                {/* Left Side: Movie Info (Glassmorphism) */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeMovie.id + '-info'}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="flex flex-col space-y-6"
                    >
                        <div className="flex gap-2">
                            <Badge variant="glass" className="border-primary/50 text-primary">Trending #1</Badge>
                            <Badge variant="glass">{activeMovie.release_date?.split('-')[0]}</Badge>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading leading-tight drop-shadow-lg">
                            {activeMovie.title}
                        </h1>

                        <p className="text-base md:text-lg text-white/70 max-w-lg backdrop-blur-md p-5 rounded-2xl bg-white/5 border border-white/10 shadow-2xl leading-relaxed">
                            {activeMovie.overview}
                        </p>

                        <div className="flex gap-4 pt-4">
                            <Link to={`/movie/${activeMovie.id}`}>
                                <Button size="lg" className="w-40 text-lg rounded-full font-bold">Play Now</Button>
                            </Link>
                            <Link to={`/movie/${activeMovie.id}`}>
                                <Button size="lg" variant="glass" className="w-40 text-lg rounded-full backdrop-blur-xl">Details</Button>
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Right Side: 3D Poster Rotation */}
                <div className="relative h-[500px] flex items-center justify-center perspective-[1200px]">
                    {movies.map((movie, index) => {
                        // Calculate relative offset (-2, -1, 0, 1, 2)
                        let offset = index - activeIndex;
                        if (offset < -2) offset += movies.length;
                        if (offset > 2) offset -= movies.length;

                        // Only render visible items
                        if (Math.abs(offset) > 2) return null;

                        const isCenter = offset === 0;

                        return (
                            <motion.div
                                key={movie.id}
                                className="absolute w-64 md:w-80 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl cursor-pointer shadow-black/50"
                                style={{
                                    zIndex: 50 - Math.abs(offset),
                                }}
                                animate={{
                                    x: offset * 140,
                                    z: isCenter ? 200 : -Math.abs(offset) * 150,
                                    rotateY: offset * -25,
                                    scale: isCenter ? 1 : 0.85,
                                    opacity: isCenter ? 1 : 1 - (Math.abs(offset) * 0.3),
                                    filter: isCenter ? 'brightness(110%) blur(0px)' : 'brightness(60%) blur(2px)',
                                }}
                                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                                onClick={() => setActiveIndex(index)}
                            >
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className="w-full h-full object-cover"
                                />

                                {/* Neon Glow beneath active poster */}
                                {isCenter && (
                                    <div className="absolute inset-0 rounded-2xl ring-2 ring-primary/50 shadow-[inset_0_0_30px_rgba(0,229,255,0.3)] pointer-events-none" />
                                )}
                            </motion.div>
                        );
                    })}
                </div>

            </div>

            {/* Carousel Navigation Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
                {movies.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`transition-all duration-300 rounded-full ${activeIndex === index
                            ? 'w-10 h-3 bg-primary shadow-[0_0_10px_rgba(0,229,255,0.8)]'
                            : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
