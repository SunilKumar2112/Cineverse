import { useParams, Link } from 'react-router-dom';
import { useMovieDetails } from '../../../services/hooks';
import { MediaHeroBanner } from '../components/MediaHeroBanner';
import { InsightsSection } from '../sections/InsightsSection';
import { CastSection } from '../sections/CastSection';
import { MediaGalleryPanel } from '../components/MediaGalleryPanel';
import { StreamingProvidersSection } from '../sections/StreamingProvidersSection';
import { MediaCard } from '../../../components/shared/MediaCard';
import type { Media } from '../../../services/tmdb';
import { DetailsHeroSkeleton, CastSectionSkeleton } from '../../../components/shared/Skeletons';

export function MediaDetailsPage() {
    const { type, id } = useParams<{ type: 'movie' | 'tv'; id: string }>();
    const mediaType = type === 'tv' ? 'tv' : 'movie';
    const { data: media, isLoading, error } = useMovieDetails(mediaType, parseInt(id || '0'));

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <DetailsHeroSkeleton />
                <CastSectionSkeleton />
            </div>
        );
    }

    if (error || !media) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
                <h1 className="text-4xl font-heading font-bold text-white mb-4 uppercase">Content Not Found</h1>
                <p className="text-white/60 mb-8">The requested media could not be retrieved at this time.</p>
                <Link to="/home" className="px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary/80 transition-all uppercase tracking-widest text-sm">
                    Return Home
                </Link>
            </div>
        );
    }

    const recommendations = media.recommendations?.results?.slice(0, 6) || [];

    return (
        <div className="min-h-screen bg-background pb-20">
            <MediaHeroBanner media={media} />

            <InsightsSection media={media} />

            <CastSection cast={media.credits?.cast} />

            <MediaGalleryPanel
                videos={media.videos?.results}
                images={media.images?.backdrops}
            />

            <StreamingProvidersSection providersData={media["watch/providers"]} />

            {/* Recommended: Recommendations */}
            {recommendations.length > 0 && (
                <section className="py-12 md:py-24 bg-gradient-to-t from-black/20 to-transparent">
                    <div className="container mx-auto px-6 mb-12">
                        <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-secondary mb-2">Recommended</h2>
                        <h3 className="text-4xl font-heading font-bold text-white uppercase">Similar Content</h3>
                    </div>
                    <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {recommendations.map((item: Media) => (
                            <MediaCard key={item.id} media={item} type={mediaType} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
