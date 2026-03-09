import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const GENRES = [
    { id: 28, name: 'Action', bg: 'rgba(255, 255, 255, 0.03)' },
    { id: 878, name: 'Sci-Fi', bg: 'rgba(255, 255, 255, 0.03)' },
    { id: 27, name: 'Horror', bg: 'rgba(255, 255, 255, 0.03)' },
    { id: 53, name: 'Thriller', bg: 'rgba(255, 255, 255, 0.03)' },
    { id: 12, name: 'Adventure', bg: 'rgba(255, 255, 255, 0.03)' },
    { id: 16, name: 'Animation', bg: 'rgba(255, 255, 255, 0.03)' },
];

export function GenreExplorer() {
    const navigate = useNavigate();

    return (
        <section className="w-full py-12 md:py-24 relative overflow-hidden bg-background">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-white/40 mb-2">Analysis</h2>
                        <h3 className="text-4xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter">Domain Categories</h3>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {GENRES.map((genre, index) => (
                        <motion.div
                            key={genre.id}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.07)' }}
                            onClick={() => navigate(`/movies?with_genres=${genre.id}`)}
                            className="relative aspect-square rounded-2xl cursor-pointer group flex items-center justify-center text-center p-6 border border-white/10 overflow-hidden transition-colors"
                            style={{ background: genre.bg }}
                        >
                            <div className="relative z-10">
                                <span className="text-sm font-heading font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
                                    {genre.name}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-px bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
        </section>
    );
}
