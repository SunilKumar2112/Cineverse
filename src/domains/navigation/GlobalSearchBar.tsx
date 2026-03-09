import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearch } from '../../services/hooks';
import { BiSearch, BiX } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import type { MediaItem } from '../../services/tmdb';

interface GlobalSearchBarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function GlobalSearchBar({ isOpen, onClose }: GlobalSearchBarProps) {
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const { data: results, isLoading } = useSearch(debouncedQuery);

    // Sync debounced query with a delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, 400);
        return () => clearTimeout(timer);
    }, [query]);

    // Scroll Lock
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // ESC key listener
    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleClose]);

    const getImageUrl = (item: MediaItem) => {
        if (item.backdrop_path) return `https://image.tmdb.org/t/p/w500${item.backdrop_path}`;
        if ('profile_path' in item && item.profile_path) return `https://image.tmdb.org/t/p/w500${item.profile_path}`;
        return null;
    };

    const getTitle = (item: MediaItem) => {
        if ('title' in item) return item.title;
        if ('name' in item) return item.name;
        return 'Unknown';
    };

    const getMediaType = (item: MediaItem) => {
        if ('media_type' in item) return item.media_type;
        if ('title' in item) return 'movie';
        return 'tv';
    };

    const getYear = (item: MediaItem) => {
        const date = ('release_date' in item ? item.release_date : ('first_air_date' in item ? item.first_air_date : null));
        return date ? date.split('-')[0] : null;
    };

    const overlay = (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-start bg-background/95 backdrop-blur-3xl pt-20 md:pt-24 px-4 md:px-6 pb-12 overflow-hidden"
                >
                    <div
                        className="absolute inset-0 z-0"
                        onClick={handleClose}
                    />

                    <div className="relative z-10 w-full max-w-5xl h-full flex flex-col">
                        {/* Search Field */}
                        <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12 px-4 group">
                            <BiSearch className="text-4xl text-white/20 group-focus-within:text-white transition-colors" />
                            <input
                                autoFocus
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search the archive..."
                                className="flex-1 bg-transparent border-none text-4xl md:text-6xl font-heading font-black text-white focus:ring-0 placeholder:text-white/5 uppercase tracking-tighter"
                            />
                            <button
                                onClick={handleClose}
                                className="p-3 rounded-full hover:bg-white/5 transition-colors text-white/30 hover:text-white"
                            >
                                <BiX className="text-4xl" />
                            </button>
                        </div>

                        {/* Status bar */}
                        <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden mb-12">
                            {isLoading && (
                                <motion.div
                                    className="h-full bg-white w-1/3"
                                    animate={{ left: ['-100%', '200%'] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                                    style={{ position: 'relative' }}
                                />
                            )}
                        </div>

                        {/* Results list */}
                        <div className="flex-1 overflow-y-auto no-scrollbar pb-20 px-2">
                            {!debouncedQuery && (
                                <div className="h-64 flex flex-col items-center justify-center opacity-20">
                                    <BiSearch className="text-8xl mb-6" />
                                    <h3 className="text-2xl font-heading uppercase tracking-[0.4em]">Intelligence System</h3>
                                    <p className="mt-2 text-sm font-bold uppercase tracking-widest">Global Asset Discovery</p>
                                </div>
                            )}

                            {results?.results && results.results.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {results.results.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                        >
                                            <Link
                                                to={`/${getMediaType(item)}/${item.id}`}
                                                onClick={handleClose}
                                                className="group block relative aspect-video rounded-[32px] overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all hover:scale-[1.02] shadow-2xl"
                                            >
                                                {getImageUrl(item) ? (
                                                    <img
                                                        src={getImageUrl(item)!}
                                                        alt={getTitle(item)}
                                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-white/10 font-black uppercase text-xs tracking-widest">No Intelligence Data</div>
                                                )}

                                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent p-8 flex flex-col justify-end">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                                                            {getMediaType(item)}
                                                        </span>
                                                        {getYear(item) && (
                                                            <>
                                                                <span className="text-[10px] text-white/40">•</span>
                                                                <span className="text-[10px] text-white/40 font-mono tabular-nums">
                                                                    {getYear(item)}
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                    <h4 className="text-xl font-bold text-white transition-colors truncate uppercase tracking-tight">
                                                        {getTitle(item)}
                                                    </h4>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : debouncedQuery && !isLoading && (
                                <div className="h-64 flex flex-col items-center justify-center opacity-20">
                                    <h3 className="text-2xl font-heading uppercase tracking-[0.2em]">Zero Matches</h3>
                                    <p className="mt-2 text-sm font-bold uppercase">No data found for "{debouncedQuery}"</p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return createPortal(overlay, document.body);
}
