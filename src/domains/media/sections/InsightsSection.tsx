import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MediaDetailsDeep } from '../../services/tmdb';
import { BiTrendingUp, BiBarChartAlt2, BiTerminal, BiShieldQuarter } from 'react-icons/bi';

interface InsightsSectionProps {
    media: MediaDetailsDeep;
}

type InsightSectionType = 'highlights' | 'market' | 'experience' | 'technical';

export function InsightsSection({ media }: InsightsSectionProps) {
    const [activeInsightSection, setActiveInsightSection] = useState<InsightSectionType>('highlights');

    const sections = [
        { id: 'highlights', label: 'Highlights', icon: BiBarChartAlt2, color: 'text-white' },
        { id: 'market', label: 'Market Impact', icon: BiTrendingUp, color: 'text-white' },
        { id: 'experience', label: 'Experience', icon: BiTerminal, color: 'text-white' },
        { id: 'technical', label: 'Technical Details', icon: BiShieldQuarter, color: 'text-white' }
    ];

    const renderContent = () => {
        switch (activeInsightSection) {
            case 'highlights':
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                            <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Core Vision</h4>
                            <p className="text-2xl font-heading text-white leading-relaxed">
                                "{media.tagline || 'A narrative venture into the heart of cinematic excellence.'}"
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Strategic Goal</h5>
                                <p className="text-white/80 text-sm leading-relaxed">{media.overview.split('.')[0]}.</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Executive Rating</h5>
                                <p className="text-white font-black text-2xl tabular-nums">{(media.vote_average * 10).toFixed(0)}% <span className="text-[10px] opacity-50 uppercase tracking-tighter">Acclaim Rating</span></p>
                            </div>
                        </div>
                    </motion.div>
                );
            case 'market':
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Market Classification</h5>
                                <div className="flex flex-wrap gap-2">
                                    {media.genres.map(g => (
                                        <span key={g.id} className="text-[10px] font-bold text-white bg-white/10 px-3 py-1 rounded-full uppercase">{g.name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Retention Duration</h5>
                                <p className="text-white font-black text-2xl tabular-nums tracking-tighter">{media.runtime ? `${media.runtime}m` : 'Variable'}</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Engagement Matches</h5>
                                <p className="text-white font-black text-2xl tabular-nums tracking-tighter">{media.recommendations?.results?.length || 0}</p>
                            </div>
                        </div>
                        <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                            <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-4">Sales Narrative</h5>
                            <p className="text-white/70 text-sm leading-relaxed">
                                High-value content asset leveraging {media.genres[0]?.name || 'cinematic'} themes for target audience acquisition.
                            </p>
                        </div>
                    </motion.div>
                );
            case 'experience':
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                            <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-4">Product Flow</h5>
                            <p className="text-white/70 text-sm leading-relaxed indent-8">
                                The informational architecture follows a {media.runtime && media.runtime > 120 ? 'high-density' : 'streamlined'} pattern, optimized for seamless user consumption and content discovery.
                            </p>
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                            <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">System Mapping</h5>
                            <p className="text-white font-black text-xl uppercase tracking-tighter">{media.genres.map(g => g.name).join(' // ')}</p>
                        </div>
                    </motion.div>
                );
            case 'technical':
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Genre</h5>
                                <div className="flex flex-wrap gap-2">
                                    {media.genres.map(g => (
                                        <span key={g.id} className="text-xs font-bold text-white bg-white/10 px-3 py-1 rounded-full uppercase">{g.name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Duration</h5>
                                <p className="text-white font-black text-2xl uppercase tracking-tighter">{media.runtime ? `${media.runtime}m` : 'Variable'}</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-3">Similar</h5>
                                <p className="text-white font-black text-2xl uppercase tracking-tighter">{media.recommendations?.results?.length || 0} Matches</p>
                            </div>
                        </div>
                        <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                            <h5 className="text-white/40 font-bold uppercase tracking-widest text-[9px] mb-4">Brief</h5>
                            <p className="text-white/70 text-sm leading-relaxed indent-8">
                                The story uses a {media.genres[0]?.name || 'cinematic'} foundation to construct a {media.runtime && media.runtime > 120 ? 'deeply immersive' : 'focused and impactful'} experience.
                            </p>
                        </div>
                    </motion.div>
                );
            case 'technical':
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="p-8 bg-background/50 backdrop-blur-3xl rounded-3xl border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="space-y-2">
                                <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">Resolution</p>
                                <p className="text-white font-mono text-xl font-bold tabular-nums">4K / HDR10+</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">Audio</p>
                                <p className="text-white font-mono text-xl font-bold tabular-nums">ATMOS 7.1</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">Assets</p>
                                <p className="text-white font-mono text-xl font-bold tabular-nums">{media.images?.backdrops?.length || 0}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">Media</p>
                                <p className="text-white font-mono text-xl font-bold tabular-nums">{media.videos?.results?.length || 0}</p>
                            </div>
                        </div>
                    </motion.div>
                );
        }
    };

    return (
        <section className="py-12 md:py-24 bg-background relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                    {/* Left: Interactive Navigation */}
                    <div className="lg:w-1/3 space-y-12">
                        <div>
                            <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary mb-2">Overview</h2>
                            <h3 className="text-4xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter leading-tight">Analysis</h3>
                        </div>

                        <div className="flex flex-col gap-4">
                            {sections.map((p) => (
                                <button
                                    key={p.id}
                                    onClick={() => setActiveInsightSection(p.id as InsightSectionType)}
                                    className={`group relative flex items-center gap-6 p-6 rounded-3xl transition-all duration-500 overflow-hidden border ${activeInsightSection === p.id
                                        ? 'bg-white/10 border-white/20 shadow-2xl scale-[1.02]'
                                        : 'bg-transparent border-white/5 hover:border-white/20'
                                        }`}
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${activeInsightSection === p.id ? 'bg-primary text-background' : 'bg-white/5 text-white/40 group-hover:text-white'
                                        }`}>
                                        <p.icon className="text-2xl" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className={`text-lg font-heading font-bold transition-colors ${activeInsightSection === p.id ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`}>
                                            {p.label}
                                        </h4>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 opacity-50 ${p.color}`}>
                                            {p.id === 'highlights' ? 'Leadership Priority' : p.id === 'market' ? 'Commercial Performance' : p.id === 'experience' ? 'User Flow' : 'Infrastructure'}
                                        </p>
                                    </div>
                                    {activeInsightSection === p.id && (
                                        <motion.div
                                            layoutId="persona-glow"
                                            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="lg:w-2/3 min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {renderContent()}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
