import { useState } from 'react';
import { MediaGrid } from '../components/shared/MediaGrid';
import { PageHeader } from '../components/shared/PageHeader';
import { MediaFilter, type FilterState } from '../components/shared/MediaFilter';

export function Movies() {
    const [filters, setFilters] = useState<FilterState>({
        with_genres: '',
        sort_by: 'popularity.desc'
    });

    return (
        <main className="min-h-screen bg-background">
            <PageHeader
                title="Cinema"
                subtitle="High-impact feature presentations and global cinematic distributions."
            />

            <MediaFilter
                type="movie"
                onFilterChange={setFilters}
            />

            <MediaGrid
                key={`${filters.with_genres}-${filters.sort_by}`}
                type="movie"
                params={{ ...filters }}
            />
        </main>
    );
}
