import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

interface MediaLightboxViewerProps {
    isOpen: boolean;
    onClose: () => void;
    images: string[];
    currentIndex: number;
    onIndexChange: (index: number) => void;
}

export function MediaLightboxViewer({ isOpen, onClose, images, currentIndex, onIndexChange }: MediaLightboxViewerProps) {
    if (!isOpen) return null;

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        onIndexChange((currentIndex - 1 + images.length) % images.length);
    };

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        onIndexChange((currentIndex + 1) % images.length);
    };

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
                onClick={onClose}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
                >
                    <HiX size={40} />
                </button>

                {/* Navigation */}
                <div className="absolute inset-x-4 md:inset-x-8 flex items-center justify-between pointer-events-none z-[110]">
                    <button
                        onClick={handlePrev}
                        className="p-4 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all pointer-events-auto backdrop-blur-md"
                    >
                        <HiChevronLeft size={32} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="p-4 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all pointer-events-auto backdrop-blur-md"
                    >
                        <HiChevronRight size={32} />
                    </button>
                </div>

                {/* Image Container */}
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="relative max-w-7xl w-full aspect-video flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <img
                        src={`https://image.tmdb.org/t/p/original${images[currentIndex]}`}
                        alt="Gallery Item"
                        className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
                    />
                </motion.div>

                {/* Counter */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/5 border border-white/10 rounded-full font-mono text-xs tracking-widest text-white/40 backdrop-blur-md">
                    {currentIndex + 1} / {images.length}
                </div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
}
