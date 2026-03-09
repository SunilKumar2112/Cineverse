import { useState } from 'react';
import { MediaGrid } from '../components/shared/MediaGrid';
import { PageHeader } from '../components/shared/PageHeader';
import { MediaFilter, type FilterState } from '../components/shared/MediaFilter';

export function TVSeries() {
    const [filters, setFilters] = useState<FilterState>({
        with_genres: '',
        sort_by: 'popularity.desc'
    });

    return (
        <main className="min-h-screen bg-background">
            <PageHeader
                title="Series"
                subtitle="High-performance serialization and global episodic distributions."
            />

            <MediaFilter
                type="tv"
                onFilterChange={setFilters}
            />

            <MediaGrid
                key={`${filters.with_genres}-${filters.sort_by}`}
                type="tv"
                params={{ ...filters }}
            />
        </main>
    );
}
