import { motion } from 'framer-motion';
import type { WatchProviderRegion, WatchProvider } from '../../services/tmdb';
import { HiOutlineExternalLink } from 'react-icons/hi';

interface StreamingProvidersSectionProps {
    providersData?: {
        results: Record<string, WatchProviderRegion>;
    };
}

export function StreamingProvidersSection({ providersData }: StreamingProvidersSectionProps) {
    if (!providersData || !providersData.results) return null;

    // Region logic: Prefer India (IN), fallback to US, fallback to first available
    const getTargetRegion = () => {
        if (providersData.results['IN']) return { code: 'IN', label: 'India', data: providersData.results['IN'] };
        if (providersData.results['US']) return { code: 'US', label: 'United States', data: providersData.results['US'] };

        const availableRegions = Object.keys(providersData.results);
        if (availableRegions.length > 0) {
            const firstRegion = availableRegions[0];
            return { code: firstRegion, label: firstRegion, data: providersData.results[firstRegion] };
        }
        return null;
    };

    const regionInfo = getTargetRegion();

    if (!regionInfo) return null;

    const { data: regionData, label } = regionInfo;

    const hasOptions = regionData.flatrate || regionData.rent || regionData.buy;
    if (!hasOptions) return null;

    const renderProviderGroup = (title: string, providers?: WatchProvider[]) => {
        if (!providers || providers.length === 0) return null;

        return (
            <div className="flex-1 min-w-[200px]">
                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[10px] mb-4">{title}</h5>
                <div className="flex flex-wrap gap-4">
                    {providers.map((provider) => (
                        <a
                            href={regionData.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={provider.provider_id}
                            className="group relative cursor-pointer block"
                            title={provider.provider_name}
                        >
                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors shadow-lg shadow-black/50">
                                <img
                                    src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                    alt={provider.provider_name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute inset-x-0 -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center pointer-events-none z-10">
                                <span className="bg-background/90 backdrop-blur-md text-white text-[9px] font-bold px-2 py-1 rounded whitespace-nowrap border border-white/10">
                                    {provider.provider_name}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section className="py-8 md:py-12 bg-background relative border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-white/40 mb-2">Streaming</h2>
                        <h3 className="text-3xl lg:text-4xl font-heading font-black text-white uppercase tracking-tighter">Network distribution</h3>
                    </div>
                    <a
                        href={regionData.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white text-white hover:text-background border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all group"
                    >
                        <span>Region: {label}</span>
                        <HiOutlineExternalLink className="w-4 h-4" />
                    </a>
                </div>

                <div className="p-6 md:p-10 bg-white/5 border border-white/10 rounded-[32px] flex flex-wrap gap-8 md:gap-12 relative overflow-hidden">
                    {renderProviderGroup('Direct Stream', regionData.flatrate)}
                    {renderProviderGroup('On-Demand Rent', regionData.rent)}
                    {renderProviderGroup('Purchase Rights', regionData.buy)}
                </div>

                <p className="text-white/30 text-[9px] uppercase tracking-widest text-center mt-6">
                    Data provided by JustWatch
                </p>
            </div>
        </section>
    );
}
