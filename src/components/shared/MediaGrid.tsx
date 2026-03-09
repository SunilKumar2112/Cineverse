import React from 'react';
import { useDiscover } from '../../services/hooks';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { MediaCard } from './MediaCard';
import { type Media } from '../../services/tmdb';
import { MediaCardSkeleton } from './Skeletons';

interface MediaGridProps {
    type: 'movie' | 'tv';
    params?: Record<string, string>;
    title?: string;
    subtitle?: string;
}

export function MediaGrid({ type, params = {}, title, subtitle }: MediaGridProps) {
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        error
    } = useDiscover(type, params);

    const { targetRef } = useIntersectionObserver({
        onIntersect: fetchNextPage,
        enabled: hasNextPage,
    });

    if (isLoading) {
        return (
            <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-12">
                    {[...Array(10)].map((_, i) => (
                        <MediaCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full py-32 flex flex-col justify-center items-center gap-4 text-white">
                <p className="text-red-500 font-bold">Error: Could not load media results</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-12 relative z-10">
            {(title || subtitle) && (
                <div className="mb-16">
                    {title && <h2 className="text-4xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter mb-4">{title}</h2>}
                    {subtitle && <p className="text-lg text-white/40 max-w-2xl">{subtitle}</p>}
                </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-12">
                {data.pages.map((page, i) => (
                    <React.Fragment key={i}>
                        {page.results.map((item: Media) => (
                            <MediaCard key={item.id} media={item} type={type} />
                        ))}
                    </React.Fragment>
                ))}
            </div>

            <div
                ref={targetRef}
                className="w-full h-32 flex items-center justify-center mt-12 text-white/50"
            >
                {isFetchingNextPage
                    ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    : hasNextPage
                        ? <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest animate-pulse">Scanning additional archives...</span>
                        : <span className="text-[10px] font-bold text-white/10 uppercase tracking-widest">Archive limit reached</span>
                }
            </div>
        </section>
    );
}
