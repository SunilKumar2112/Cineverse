import { motion } from 'framer-motion';
import { Badge } from '../../../components/ui/badge';
import type { MediaDetailsDeep, Genre } from '../../../services/tmdb';

interface MediaHeroBannerProps {
    media: MediaDetailsDeep;
}

export function MediaHeroBanner({ media }: MediaHeroBannerProps) {
    const title = media.title || media.name;
    const releaseDate = media.release_date || media.first_air_date;
    const year = releaseDate?.split('-')[0];
    const runtime = media.runtime || (media.episode_run_time ? media.episode_run_time[0] : null);

    // Format runtime to hours and minutes
    const formattedRuntime = runtime ?
        `${Math.floor(runtime / 60)}h ${runtime % 60}m` :
        (media.number_of_seasons ? `${media.number_of_seasons} Seasons` : 'N/A');

    return (
        <section className="relative w-full min-h-[60vh] lg:h-[90vh] overflow-hidden flex items-start lg:items-center pt-56 md:pt-56 lg:pt-0 pb-8 lg:py-0">
            {/* Full-bleed Backdrop with Masking */}
            <div className="absolute inset-0 z-0">
                <img
                    src={`https://image.tmdb.org/t/p/original${media.backdrop_path}`}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-8 md:pb-12">
                {/* Poster Card Reveal */}
                <motion.div
                    initial={{ opacity: 0, y: 50, rotateY: 20 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="hidden lg:block lg:col-span-3 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                >
                    <img
                        src={`https://image.tmdb.org/t/p/w780${media.poster_path}`}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Metadata Column */}
                <div className="lg:col-span-9 flex flex-col space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <div className="flex flex-wrap gap-3 mb-4">
                            <Badge variant="glass" className="border-accent/40 text-white/90 uppercase tracking-[0.2em] font-bold">
                                Featured Content
                            </Badge>
                            {media.genres?.slice(0, 3).map((genre: Genre) => (
                                <Badge key={genre.id} variant="glass" className="border-white/20 text-white/80">
                                    {genre.name}
                                </Badge>
                            ))}
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-8xl font-heading font-black text-white uppercase leading-none drop-shadow-2xl">
                            {title}
                        </h1>

                        <div className="flex items-center gap-6 mt-6 text-white/60 font-semibold tracking-widest text-sm tabular-nums">
                            <span className="flex items-center gap-2">
                                <span className="text-white font-black">★</span> {media.vote_average?.toFixed(1)}
                            </span>
                            <span>{year}</span>
                            <span>{formattedRuntime}</span>
                            {media.certification && (
                                <span className="px-2 py-0.5 border border-white/20 rounded text-[10px] font-bold">
                                    {media.certification}
                                </span>
                            )}
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="text-base md:text-lg lg:text-xl text-white/80 max-w-3xl leading-relaxed bg-black/20 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-2xl"
                    >
                        {media.tagline && <span className="block text-white/50 font-bold mb-2 tracking-widest uppercase text-xs">{media.tagline}</span>}
                        {media.overview}
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
