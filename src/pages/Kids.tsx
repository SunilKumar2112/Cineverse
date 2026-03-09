import { MediaGrid } from '../components/shared/MediaGrid';
import { PageHeader } from '../components/shared/PageHeader';

export function Kids() {
    return (
        <main className="min-h-screen bg-background">
            <PageHeader
                title="Family"
                subtitle="Verified developmental content and high-retention assets."
            />
            <div className="pt-12">
                <MediaGrid
                    type="movie"
                    params={{
                        // Animation: 16, Family: 10751
                        with_genres: '16,10751',
                        sort_by: 'popularity.desc'
                    }}
                />
            </div>
        </main>
    );
}
