import { motion } from 'framer-motion';
import type { CastMember } from '../../../services/tmdb';

interface CastSectionProps {
    cast: CastMember[];
}

export function CastSection({ cast }: CastSectionProps) {
    if (!cast || cast.length === 0) return null;

    // Only show the top 15 cast members
    const topCast = cast.slice(0, 15);

    return (
        <section className="py-12 md:py-24 bg-background">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-secondary mb-2 opacity-50">Talent</h2>
                <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter">Cast</h1>
            </div>

            <div className="flex overflow-x-auto gap-8 px-6 pb-8 no-scrollbar snap-x">
                {/* Spacer for alignment */}
                <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] hidden xl:block" />

                {topCast.map((member, index) => (
                    <motion.div
                        key={member.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex-shrink-0 w-40 snap-start group"
                    >
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 border border-white/5 group-hover:border-secondary/50 transition-colors shadow-2xl">
                            {member.profile_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w300${member.profile_path}`}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            ) : (
                                <div className="w-full h-full bg-white/5 flex items-center justify-center">
                                    <span className="text-white/20 text-4xl font-black">!</span>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <h4 className="text-white font-bold text-sm tracking-tight truncate">{member.name}</h4>
                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-1 truncate">{member.character}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
