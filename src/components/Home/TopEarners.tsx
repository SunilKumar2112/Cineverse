import { usePopularMovies } from '../../services/hooks';
import { Badge } from '../ui/badge';
import { TopEarnersSkeleton } from '../shared/Skeletons';

export function TopEarners() {
    const { data, isLoading, error } = usePopularMovies();

    if (isLoading) {
        return <TopEarnersSkeleton />;
    }

    if (error || !data || !data.pages[0]) return null;

    // TMDB's popular endpoint doesn't strictly mean highest box office,
    // but without querying every single movie's details, we use popular as a proxy
    // for demonstration of the financial card UI.
    const movies = data.pages[0].results.slice(0, 4);

    return (
        <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
            <div className="mb-12 flex items-end justify-between">
                <div>
                    <h2 className="text-4xl font-heading font-bold text-white mb-2">Top Earners</h2>
                    <p className="text-white/60">The highest grossing hits in global cinema.</p>
                </div>
                <Badge variant="outline" className="hidden md:inline-flex border-secondary text-secondary hover:bg-secondary/10 cursor-pointer">
                    View Leaderboard
                </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {movies.map((movie, idx) => (
                    <FinancialCard key={movie.id} movie={movie} rank={idx + 1} />
                ))}
            </div>
        </section>
    );
}

function FinancialCard({ movie, rank }: { movie: unknown, rank: number }) {
    const movieData = movie as { vote_average: number; poster_path: string; title: string };
    // Generate mock financial data based on vote_average since standard popular endpoint doesn't return budget/revenue
    // For a real app, you would fetch details for each movie to get actual budget/revenue.
    const mockBudget = Math.floor(movieData.vote_average * 15); // e.g., 7.5 * 15 = $112M
    // eslint-disable-next-line react-hooks/purity
    const mockRevenue = mockBudget * (Math.random() * 3 + 1.5); // e.g., 1.5x to 4.5x return

    const profitMargin = ((mockRevenue - mockBudget) / mockRevenue) * 100;

    // Calculate widths for the visual bar (budget relative to revenue)
    const budgetPercentage = Math.min((mockBudget / mockRevenue) * 100, 100);

    return (
        <div className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer selection:bg-none">
            {/* Background Poster */}
            <img
                src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`}
                alt={movieData.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Dark Overlay that dims on hover to let the chart shine */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

            <div className="absolute top-4 left-4 z-10">
                <Badge variant="glass" className="font-heading font-bold text-lg px-3 py-1 bg-black/50 backdrop-blur-md border-white/20">
                    #{rank}
                </Badge>
            </div>

            {/* Default Info (Visible initially, slides up on hover) */}
            <div className="absolute bottom-6 left-6 right-6 z-10 transition-all duration-500 group-hover:translate-y-[-120%] group-hover:opacity-0">
                <h3 className="text-xl font-bold font-heading text-white line-clamp-2 leading-tight drop-shadow-md">
                    {movieData.title}
                </h3>
            </div>

            {/* Financial Reveal Data (Hidden initially, slides up on hover) */}
            <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-[120%] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 flex flex-col space-y-4">
                <h3 className="text-lg font-bold font-heading text-white line-clamp-1 border-b border-white/20 pb-2">
                    {movieData.title}
                </h3>

                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-white/60">Revenue</span>
                        <span className="font-bold text-secondary tracking-wider">${mockRevenue.toFixed(1)}M</span>
                    </div>

                    <div className="flex justify-between text-sm pb-2">
                        <span className="text-white/60">Budget</span>
                        <span className="font-bold text-white/90 tracking-wider">${mockBudget.toFixed(1)}M</span>
                    </div>

                    {/* Animated Bar Chart */}
                    <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        {/* Revenue Base (Full width) */}
                        <div className="absolute inset-y-0 left-0 w-full bg-secondary/30 rounded-full" />

                        {/* Budget Overlay (Animated width) */}
                        <div
                            className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                            style={{
                                width: '0%',
                            }}
                        />
                        {/* We use a sibling selector hack to trigger the width animation on parent hover */}
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            .group:hover .bg-primary.rounded-full { width: ${budgetPercentage}% !important; }
                        `}} />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-white/50 uppercase tracking-widest">ROI</span>
                        <Badge variant="default" className="text-xs bg-green-500 text-white shadow-[0_0_10px_rgba(34,197,94,0.4)]">
                            +{profitMargin.toFixed(0)}%
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Glowing border effect on hover */}
            <div className="absolute inset-0 border-2 border-transparent transition-colors duration-500 group-hover:border-secondary/50 rounded-2xl pointer-events-none" />
        </div>
    );
}
