import React, { useRef } from 'react';
import { useUpcomingMovies } from '../../services/hooks';
import { MediaCard } from '../shared/MediaCard';
import { UpcomingSkeleton } from '../shared/Skeletons';

export function Upcoming() {
    const { data, isLoading } = useUpcomingMovies();
    const containerRef = useRef<HTMLDivElement>(null);

    if (isLoading || !data) return <UpcomingSkeleton />;

    // Get the first 10 upcoming movies
    const upcoming = data.pages[0]?.results.slice(0, 10) || [];

    return (
        <section className="w-full py-20 bg-gradient-to-b from-transparent to-background/50 relative overflow-hidden">
            <div className="container mx-auto px-6 mb-12">
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-white/20 mb-2">Strategic Pipeline</h2>
                        <h3 className="text-4xl font-heading font-black text-white uppercase">Market Outlook</h3>
                    </div>
                    <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-white/10 to-transparent mx-8 mb-4 opacity-30" />
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest max-w-[200px] mb-2 leading-relaxed">Anticipated assets pending global distribution.</p>
                </div>
            </div>

            {/* Horizontal Scroll Area */}
            <div
                ref={containerRef}
                className="flex overflow-x-auto gap-8 px-6 pb-12 snap-x no-scrollbar"
                style={{ scrollbarWidth: 'none' }}
            >
                {/* Spacer for left container alignment */}
                <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] hidden xl:block" />

                {upcoming.map((movie) => (
                    <div
                        key={movie.id}
                        className="flex-shrink-0 w-[240px] md:w-[280px] snap-start relative group"
                    >
                        {/* Shimmer Effect */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary/20 via-primary/20 to-secondary/20 rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse" />

                        <MediaCard media={movie} type="movie" />

                        {/* Status overlay */}
                        <div className="absolute top-4 left-4 pointer-events-none">
                            <div className="px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                <span className="text-[10px] font-black uppercase text-white">Pending Distribution</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Right spacer for balance */}
                <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] hidden xl:block" />
            </div>

            {/* Background Decorative Element */}
            <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
        </section>
    );
}
