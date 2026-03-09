import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTopRatedMoviesList, useTrendingMovies, usePopularMoviesList } from '../../services/hooks';
import { TopChartsSkeleton } from '../shared/Skeletons';

type SignalCategory = 'top_rated' | 'trending' | 'popular';

export function TopCharts() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState<SignalCategory>('top_rated');
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

    const topRatedQuery = useTopRatedMoviesList(1);
    const trendingQuery = useTrendingMovies('week');
    const popularQuery = usePopularMoviesList(1);

    const activeQuery = activeCategory === 'top_rated'
        ? topRatedQuery
        : activeCategory === 'trending'
            ? trendingQuery
            : popularQuery;

    if (activeQuery.isLoading || !activeQuery.data) {
        return <TopChartsSkeleton />;
    }

    const topTen = activeQuery.data.results.slice(0, 10);
    const activeMovie = hoveredIndex !== null ? topTen[hoveredIndex] : null;

    const categories: { id: SignalCategory; label: string; sub: string }[] = [
        { id: 'top_rated', label: 'Masterpiece Index', sub: 'High-Value Assets' },
        { id: 'trending', label: 'Market Momentum', sub: 'Global Performance' },
        { id: 'popular', label: 'Consumer Demand', sub: 'Market Share Leaders' }
    ];

    const currentTitle = categories.find(c => c.id === activeCategory);

    return (
        <section className="relative w-full py-16 md:py-24 overflow-hidden min-h-[600px] md:min-h-[700px] flex items-center">
            {/* Dynamic Background Backdrop */}
            <AnimatePresence mode="wait">
                {activeMovie && (
                    <motion.div
                        key={`${activeCategory}-${activeMovie.id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 z-0"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[80px] scale-110"
                            style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${activeMovie.backdrop_path})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-background" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6 relative z-10">
                {/* Switcher */}
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div className="max-w-xl">
                        <motion.h2
                            key={`sub-${activeCategory}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 0.5, y: 0 }}
                            className="text-sm font-bold tracking-[0.4em] uppercase text-white mb-2"
                        >
                            {currentTitle?.sub}
                        </motion.h2>
                        <motion.h3
                            key={`label-${activeCategory}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter leading-none"
                        >
                            {currentTitle?.label}
                        </motion.h3>
                    </div>

                    <div className="flex p-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    setActiveCategory(cat.id);
                                    setHoveredIndex(0);
                                }}
                                className={`relative px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 overflow-hidden ${activeCategory === cat.id ? 'text-background' : 'text-white/40 hover:text-white/70'}`}
                            >
                                <span className="relative z-10">{cat.id.replace('_', ' ')}</span>
                                {activeCategory === cat.id && (
                                    <motion.div
                                        layoutId="active-cat"
                                        className="absolute inset-0 bg-white"
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
                    {/* Left: Ranked List */}
                    <div className="w-full md:w-1/2 flex flex-col">
                        <div className="flex flex-col">
                            {topTen.map((movie, index) => (
                                <motion.div
                                    key={`${activeCategory}-${movie.id}`}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onClick={() => navigate(`/movie/${movie.id}`)}
                                    className={`group flex items-center gap-4 md:gap-6 py-4 cursor-pointer border-b border-white/5 transition-all duration-500 ${hoveredIndex === index ? 'border-white/20 translate-x-1 md:translate-x-3' : 'hover:border-white/10'}`}
                                >
                                    <span className={`text-4xl md:text-5xl font-heading font-black tabular-nums select-none transition-all duration-500 flex-shrink-0 w-12 md:w-16 ${hoveredIndex === index ? 'text-white scale-110' : 'text-white/10'}`}>
                                        {(index + 1).toString().padStart(2, '0')}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <h4 className={`text-2xl font-heading font-bold transition-all duration-500 truncate ${hoveredIndex === index ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`}>
                                            {movie.title}
                                        </h4>
                                        <div className={`flex items-center gap-3 mt-1 transition-opacity duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}`}>
                                            <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] tabular-nums">Rating: {(movie.vote_average * 10).toFixed(0)}%</span>
                                            <span className="text-white/20 text-[10px]">•</span>
                                            <span className="text-white/40 text-[10px] font-mono tabular-nums">{movie.release_date.split('-')[0]}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Focused Movie Preview */}
                    <div className="hidden md:flex w-1/2 justify-center perspective-1000">
                        <AnimatePresence mode="wait">
                            {activeMovie ? (
                                <motion.div
                                    key={`${activeCategory}-${activeMovie.id}`}
                                    initial={{ opacity: 0, x: 100, rotateY: 30 }}
                                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                    exit={{ opacity: 0, x: -100, rotateY: -30 }}
                                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                                    onClick={() => navigate(`/movie/${activeMovie.id}`)}
                                    className="relative w-[320px] lg:w-[400px] aspect-[2/3] rounded-[32px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] border border-white/10 group cursor-pointer"
                                >
                                    <img
                                        src={`https://image.tmdb.org/t/p/w780${activeMovie.poster_path}`}
                                        alt={activeMovie.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent p-10 flex flex-col justify-end">
                                        <div className="flex items-center gap-4 mb-4">
                                            <span className="text-white font-black text-4xl tracking-tighter drop-shadow-lg tabular-nums">#{hoveredIndex !== null ? hoveredIndex + 1 : ''}</span>
                                            <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
                                                Featured
                                            </div>
                                        </div>
                                        <h4 className="text-3xl lg:text-4xl font-heading font-black text-white mb-4 uppercase leading-none">{activeMovie.title}</h4>
                                        <p className="text-white/70 text-sm line-clamp-4 leading-relaxed font-medium mb-2">{activeMovie.overview}</p>
                                    </div>
                                    <div className="absolute inset-0 pointer-events-none border-[12px] border-white/5 rounded-[32px]" />
                                </motion.div>
                            ) : (
                                <div className="w-[320px] lg:w-[400px] aspect-[2/3] rounded-[32px] border-2 border-dashed border-white/5 flex items-center justify-center">
                                    <p className="text-white/10 font-heading tracking-widest uppercase text-xs">Loading Selection</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
