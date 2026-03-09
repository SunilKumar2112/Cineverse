import { useState } from 'react';
import { useGenres } from '../../services/hooks';

interface MediaFilterProps {
    type: 'movie' | 'tv';
    onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
    with_genres: string;
    sort_by: string;
}

export function MediaFilter({ type, onFilterChange }: MediaFilterProps) {
    const { data: genres } = useGenres(type);
    const [activeGenre, setActiveGenre] = useState('');
    const [activeSort, setActiveSort] = useState('popularity.desc');

    const handleGenreChange = (genreId: string) => {
        setActiveGenre(genreId);
        onFilterChange({ with_genres: genreId, sort_by: activeSort });
    };

    const handleSortChange = (sort: string) => {
        setActiveSort(sort);
        onFilterChange({ with_genres: activeGenre, sort_by: sort });
    };

    const sortOptions = [
        { label: 'Most Popular', value: 'popularity.desc' },
        { label: 'Highest Rated', value: 'vote_average.desc' },
        { label: 'Newest First', value: 'release_date.desc' },
    ];

    return (
        <div className="container mx-auto px-6 mb-12 relative z-20">
            <div className="flex flex-wrap items-center gap-12">
                {/* Genre Selector */}
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Genre</span>
                    <select
                        className="bg-transparent text-white/80 text-lg font-bold border-b border-white/10 py-2 focus:ring-0 focus:border-white cursor-pointer appearance-none pr-8 min-w-[150px]"
                        value={activeGenre}
                        onChange={(e) => handleGenreChange(e.target.value)}
                    >
                        <option value="" className="bg-background">All Categories</option>
                        {genres?.map((genre) => (
                            <option key={genre.id} value={genre.id.toString()} className="bg-background">
                                {genre.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Sort Selector */}
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Sort By</span>
                    <select
                        className="bg-transparent text-white/80 text-lg font-bold border-b border-white/10 py-2 focus:ring-0 focus:border-white cursor-pointer appearance-none pr-8 min-w-[150px]"
                        value={activeSort}
                        onChange={(e) => handleSortChange(e.target.value)}
                    >
                        {sortOptions.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-background">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
