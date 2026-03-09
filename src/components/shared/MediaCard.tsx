import { Link } from 'react-router-dom';
import { Badge } from '../ui/badge';
import type { Movie, TVShow } from '../../services/tmdb';

interface MediaCardProps {
    media: Movie | TVShow;
    type: 'movie' | 'tv';
}

export function MediaCard({ media, type }: MediaCardProps) {
    if (!media.poster_path) return null;

    const title = type === 'movie' ? (media as Movie).title : (media as TVShow).name;
    const date = type === 'movie' ? (media as Movie).release_date : (media as TVShow).first_air_date;
    const year = date?.split('-')[0] || 'TBA';

    return (
        <Link
            to={`/${type}/${media.id}`}
            className="group relative w-full aspect-[2/3] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-2 block"
        >
            <img
                src={`https://image.tmdb.org/t/p/w500${media.poster_path}`}
                alt={title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover rounded-2xl transition-all duration-500 group-hover:scale-105"
            />

            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Active Border Effect */}
            <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-accent/40 transition-colors duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.0)] group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] pointer-events-none" />

            <div className="absolute top-2 right-2">
                <Badge variant="glass" className="font-bold border-white/10 px-2 py-0.5 text-xs tabular-nums">
                    ★ {media.vote_average.toFixed(1)}
                </Badge>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h3 className="text-white font-bold font-heading text-sm line-clamp-2 drop-shadow-md">
                    {title}
                </h3>
                <p className="text-white/60 text-xs mt-1">
                    {year}
                </p>
            </div>
        </Link>
    );
}
