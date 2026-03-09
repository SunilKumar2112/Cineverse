import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { getTrendingMovies, getPopularMovies, getTopRatedMovies, getUpcomingMovies, getMovieDetails, discoverMedia, getGenres, searchMulti, type PaginatedResponse, type Media, type MediaDetailsDeep } from './tmdb';

// Hook for fetching a simple list of top rated movies
export function useTopRatedMoviesList(page: number = 1) {
    return useQuery({
        queryKey: ['top_rated', 'movies', 'list', page],
        queryFn: () => getTopRatedMovies(page),
    });
}

// Hook for fetching upcoming movies
export function useUpcomingMovies() {
    return useInfiniteQuery({
        queryKey: ['upcoming', 'movies'],
        queryFn: ({ pageParam = 1 }) => getUpcomingMovies(pageParam as number),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages && lastPage.page < 500) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
}

// Hook for fetching trending movies
export function useTrendingMovies(timeWindow: 'day' | 'week' = 'day') {
    return useQuery({
        queryKey: ['trending', 'movies', timeWindow],
        queryFn: () => getTrendingMovies(timeWindow),
    });
}

// Hook for fetching popular movies with infinite scroll support
export function usePopularMovies() {
    return useInfiniteQuery({
        queryKey: ['popular', 'movies', 'infinite'],
        queryFn: ({ pageParam = 1 }) => getPopularMovies(pageParam as number),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            // TMDB limits to 500 pages maximum usually
            if (lastPage.page < lastPage.total_pages && lastPage.page < 500) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
}

// Hook for fetching a simple list of popular movies (not infinite)
export function usePopularMoviesList(page: number = 1) {
    return useQuery({
        queryKey: ['popular', 'movies', 'list', page],
        queryFn: () => getPopularMovies(page),
    });
}

// Hook for fetching full media details including appended responses
export function useMovieDetails(type: 'movie' | 'tv', id: number) {
    return useQuery<MediaDetailsDeep>({
        queryKey: ['media', type, id],
        queryFn: () => getMovieDetails(type, id),
        enabled: !!id, // Only fetch if ID is provided
    });
}

// Hook for discovering media (Movies/TV) with custom filters and infinite scroll
export function useDiscover(type: 'movie' | 'tv', params: Record<string, string> = {}) {
    return useInfiniteQuery({
        queryKey: ['discover', type, params],
        queryFn: ({ pageParam = 1 }) => discoverMedia<Media>(type, {
            ...params,
            page: (pageParam as number).toString()
        }),
        initialPageParam: 1,
        getNextPageParam: (lastPage: PaginatedResponse<Media>) => {
            if (lastPage.page < lastPage.total_pages && lastPage.page < 500) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
}

// Hook for fetching genres
export function useGenres(type: 'movie' | 'tv') {
    return useQuery({
        queryKey: ['genres', type],
        queryFn: () => getGenres(type),
        staleTime: 1000 * 60 * 60 * 24, // 24 hours
    });
}

// Hook for multi-search
export function useSearch(query: string) {
    return useQuery({
        queryKey: ['search', query],
        queryFn: () => searchMulti(query),
        enabled: query.length > 2,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}
