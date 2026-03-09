import { Skeleton } from "../ui/skeleton";

export function HeroSkeleton() {
    return (
        <div className="relative w-full h-[80vh] flex items-center justify-center pt-20">
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col space-y-6">
                    <div className="flex gap-2">
                        <Skeleton className="w-32 h-6 rounded-full" />
                        <Skeleton className="w-16 h-6 rounded-full" />
                    </div>
                    <Skeleton className="w-3/4 h-16 md:h-24" />
                    <Skeleton className="w-full h-24" />
                    <div className="flex gap-4 pt-4">
                        <Skeleton className="w-40 h-14 rounded-full" />
                        <Skeleton className="w-40 h-14 rounded-full" />
                    </div>
                </div>
                <div className="relative h-[500px] flex items-center justify-center">
                    <Skeleton className="w-64 md:w-80 aspect-[2/3] rounded-2xl shadow-2xl" />
                </div>
            </div>
        </div>
    );
}

export function MediaCardSkeleton() {
    return (
        <div className="w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Skeleton className="w-full h-full" />
        </div>
    );
}

export function CastSectionSkeleton() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6 mb-12">
                <Skeleton className="w-48 h-4 mb-2" />
                <Skeleton className="w-64 h-10" />
            </div>
            <div className="flex overflow-x-auto gap-8 px-6 no-scrollbar">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="flex-shrink-0 w-40">
                        <Skeleton className="w-full aspect-[3/4] rounded-2xl mb-4" />
                        <Skeleton className="w-32 h-4 mb-2" />
                        <Skeleton className="w-24 h-3" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function DetailsHeroSkeleton() {
    return (
        <section className="relative w-full h-[90vh] flex items-center">
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-12">
                <div className="hidden lg:block lg:col-span-3 aspect-[2/3]">
                    <Skeleton className="w-full h-full rounded-2xl" />
                </div>
                <div className="lg:col-span-9 flex flex-col space-y-6">
                    <div className="flex gap-3 mb-4">
                        <Skeleton className="w-40 h-6 rounded-full" />
                        <Skeleton className="w-24 h-6 rounded-full" />
                        <Skeleton className="w-24 h-6 rounded-full" />
                    </div>
                    <Skeleton className="w-2/3 h-20 uppercase" />
                    <div className="flex gap-6 mt-6">
                        <Skeleton className="w-16 h-4" />
                        <Skeleton className="w-16 h-4" />
                        <Skeleton className="w-16 h-4" />
                    </div>
                    <Skeleton className="w-full h-40 rounded-2xl" />
                </div>
            </div>
        </section>
    );
}

export function TopChartsSkeleton() {
    return (
        <section className="relative w-full py-24 overflow-hidden min-h-[600px] flex items-center bg-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                        <div className="mb-8">
                            <Skeleton className="w-40 h-4 mb-2" />
                            <Skeleton className="w-64 h-10" />
                        </div>
                        <div className="flex flex-col gap-4">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="flex items-center gap-6 py-3 border-b border-white/5">
                                    <Skeleton className="w-12 h-10" />
                                    <Skeleton className="w-full h-6" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hidden md:flex w-1/2 justify-center">
                        <Skeleton className="w-[300px] lg:w-[350px] aspect-[2/3] rounded-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export function UpcomingSkeleton() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6 mb-12">
                <Skeleton className="w-48 h-4 mb-2" />
                <Skeleton className="w-64 h-10" />
            </div>
            <div className="flex gap-6 px-6 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex-shrink-0 w-64 md:w-80">
                        <Skeleton className="w-full aspect-video rounded-2xl" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function TopEarnersSkeleton() {
    return (
        <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
            <div className="mb-12">
                <Skeleton className="w-64 h-10 mb-2" />
                <Skeleton className="w-96 h-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="w-full aspect-[3/4] rounded-2xl" />
                ))}
            </div>
        </section>
    );
}
