import { HeroCarousel } from '../components/Home/HeroCarousel'
import { TopCharts } from '../components/Home/TopCharts'
import { Upcoming } from '../components/Home/Upcoming'
import { GenreExplorer } from '../components/Home/GenreExplorer'

export function Home() {
    return (
        <main className="min-h-screen pb-32">
            {/* 3D Hero Section */}
            <HeroCarousel />

            {/* Component Hierarchy */}
            <div className="flex flex-col gap-12 lg:gap-24">
                <TopCharts />

                <GenreExplorer />

                <Upcoming />
            </div>
        </main>
    )
}
