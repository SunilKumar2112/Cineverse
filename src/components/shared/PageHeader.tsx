import { motion } from 'framer-motion';

interface PageHeaderProps {
    title: string;
    subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
    return (
        <header className="relative w-full pt-28 md:pt-48 pb-12 md:pb-16 overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-4xl"
                >
                    <h1 className="text-4xl md:text-7xl lg:text-9xl font-heading font-black text-white tracking-tighter mb-6 md:mb-8 uppercase leading-none">
                        {title}
                    </h1>

                    <p className="text-base md:text-xl lg:text-2xl text-white/40 font-medium leading-relaxed max-w-2xl">
                        {subtitle}
                    </p>
                </motion.div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none" />
        </header>
    );
}
