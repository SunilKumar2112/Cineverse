import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlay, HiPhotograph } from 'react-icons/hi';
import { MediaLightboxViewer } from './MediaLightboxViewer';
import type { Video, TMDBImage } from '../../../services/tmdb';

interface MediaGalleryPanelProps {
    videos: Video[];
    images: TMDBImage[];
}

type MediaTabType = 'trailers' | 'visuals';

export function MediaGalleryPanel({ videos, images }: MediaGalleryPanelProps) {
    const [activeMediaTab, setActiveMediaTab] = useState<MediaTabType>('trailers');
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

    const backdrops = images || [];
    const filteredVideos = videos?.filter(v => v.site === 'YouTube') || [];
    const defaultTrailer = filteredVideos.find(v => v.type === 'Trailer') || filteredVideos[0];
    const mainTrailer = activeVideoId ? (filteredVideos.find(v => v.id === activeVideoId) || defaultTrailer) : defaultTrailer;

    if (filteredVideos.length === 0 && backdrops.length === 0) return null;

    const tabs: { id: MediaTabType; label: string; icon: any }[] = [
        { id: 'trailers', label: 'Trailers', icon: HiPlay },
        { id: 'visuals', label: 'Visuals', icon: HiPhotograph },
    ];

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-white/40 mb-2">Media Assets</h2>
                        <h3 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter leading-none">
                            Visual Intelligence
                        </h3>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex p-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveMediaTab(tab.id)}
                                className={`relative flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 overflow-hidden ${activeMediaTab === tab.id ? 'text-background' : 'text-white/40 hover:text-white/70'}`}
                            >
                                <tab.icon className="relative z-10 w-4 h-4" />
                                <span className="relative z-10">{tab.label}</span>
                                {activeMediaTab === tab.id && (
                                    <motion.div
                                        layoutId="active-gallery-tab"
                                        className="absolute inset-0 bg-white"
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeMediaTab === 'trailers' ? (
                        <motion.div
                            key="trailers"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            {/* Main Featured Video */}
                            {mainTrailer && (
                                <div className="lg:col-span-8 flex flex-col gap-6">
                                    <div className="relative aspect-video rounded-[32px] overflow-hidden border border-white/10 shadow-2xl group">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${mainTrailer.key}?rel=0&modestbranding=1`}
                                            title={mainTrailer.name}
                                            className="w-full h-full"
                                            allowFullScreen
                                        />
                                        <div className="absolute inset-0 pointer-events-none border-[12px] border-background/20 rounded-[32px]" />
                                    </div>
                                    <div className="flex items-center justify-between px-4">
                                        <h4 className="text-xl font-bold text-white uppercase tracking-tight">{mainTrailer.name}</h4>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-white px-3 py-1 bg-white/10 rounded-full border border-white/20">Featured</span>
                                    </div>
                                </div>
                            )}

                            {/* Additional Videos List */}
                            <div className="lg:col-span-4 flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                {filteredVideos.filter(v => v.id !== mainTrailer?.id).map((video) => (
                                    <div
                                        key={video.id}
                                        className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group cursor-pointer"
                                        onClick={() => setActiveVideoId(video.id)}
                                    >
                                        <div className="relative w-32 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                                            <img
                                                src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                                                alt={video.name}
                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <HiPlay className="text-white w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">{video.type}</p>
                                            <h5 className="text-sm font-bold text-white/70 group-hover:text-white line-clamp-2 transition-colors">{video.name}</h5>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="images"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                        >
                            {backdrops.map((img, index) => (
                                <motion.div
                                    key={img.file_path}
                                    layoutId={img.file_path}
                                    className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 cursor-zoom-in group shadow-lg"
                                    onClick={() => setLightboxIndex(index)}
                                >
                                    <img
                                        src={`https://image.tmdb.org/t/p/w780${img.file_path}`}
                                        alt="Backdrop"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/50">View Original</span>
                                    </div>
                                    <div className="absolute inset-0 border-[6px] border-white/5 rounded-2xl pointer-events-none" />
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                <MediaLightboxViewer
                    isOpen={lightboxIndex !== null}
                    onClose={() => setLightboxIndex(null)}
                    images={backdrops.map(img => img.file_path)}
                    currentIndex={lightboxIndex || 0}
                    onIndexChange={setLightboxIndex}
                />
            </div>
        </section>
    );
}
