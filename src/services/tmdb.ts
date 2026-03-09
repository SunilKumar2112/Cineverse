import { logger } from '../utils/logger';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_TOKEN = import.meta.env.VITE_TMDB_API_TOKEN;

// Default headers for all TMDB requests
const headers = {
    Authorization: `Bearer ${TMDB_API_TOKEN}`,
    accept: 'application/json',
};

// Generic fetcher
export async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    if (!TMDB_API_TOKEN) {
        logger.error('TMDB API token is missing in environment variables.');
        throw new Error('TMDB API token is missing');
    }

    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);

    // Append standard params and any custom params
    url.searchParams.append('language', 'en-US');
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    logger.info(`Fetching from TMDB: ${url.pathname}${url.search}`);

    const response = await fetch(url.toString(), { headers });

    if (!response.ok) {
        const errorBody = await response.text();
        logger.error(`TMDB API error ${response.status}: ${errorBody}`);
        throw new Error(`TMDB API request failed with status ${response.status}`);
    }

    return response.json();
}

// Specific API Calls

export interface BaseMedia {
    id: number;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    genre_ids: number[];
}

export interface Movie extends BaseMedia {
    title: string;
    release_date: string;
}

export interface TVShow extends BaseMedia {
    name: string;
    first_air_date: string;
}

export type Media = Movie | TVShow;
export type MediaItem = Media & { media_type?: string };

export interface Genre {
    id: number;
    name: string;
}

export interface CastMember {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
}

export interface Video {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
}

export interface TMDBImage {
    file_path: string;
    width: number;
    height: number;
}

export interface WatchProvider {
    provider_id: number;
    provider_name: string;
    logo_path: string;
}

export interface WatchProviderRegion {
    link: string;
    flatrate?: WatchProvider[];
    rent?: WatchProvider[];
    buy?: WatchProvider[];
}

export interface MediaDetailsDeep extends BaseMedia {
    title?: string;
    name?: string;
    release_date?: string;
    first_air_date?: string;
    genres: Genre[];
    runtime?: number;
    episode_run_time?: number[];
    tagline: string;
    certification?: string;
    number_of_seasons?: number;
    number_of_episodes?: number;
    credits: {
        cast: CastMember[];
    };
    videos: {
        results: Video[];
    };
    images: {
        backdrops: TMDBImage[];
    };
    recommendations: PaginatedResponse<Media>;
    "watch/providers"?: {
        results: Record<string, WatchProviderRegion>;
    };
}

export interface PaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<PaginatedResponse<Movie>> {
    return fetchFromTMDB<PaginatedResponse<Movie>>(`/trending/movie/${timeWindow}`);
}

export async function getPopularMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
    return fetchFromTMDB<PaginatedResponse<Movie>>('/movie/popular', { page: page.toString() });
}

export async function getTopRatedMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
    return fetchFromTMDB<PaginatedResponse<Movie>>('/movie/top_rated', { page: page.toString() });
}

export async function getMovieDetails(type: 'movie' | 'tv', id: number): Promise<MediaDetailsDeep> {
    // Utilizing append_to_response as requested in documentation
    return fetchFromTMDB<MediaDetailsDeep>(`/${type}/${id}`, {
        append_to_response: 'videos,images,credits,recommendations,similar,watch/providers',
    });
}

export async function getUpcomingMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
    return fetchFromTMDB<PaginatedResponse<Movie>>('/movie/upcoming', { page: page.toString() });
}

export async function discoverMedia<T>(type: 'movie' | 'tv', params: Record<string, string> = {}): Promise<PaginatedResponse<T>> {
    return fetchFromTMDB<PaginatedResponse<T>>(`/discover/${type}`, params);
}

export async function getGenres(type: 'movie' | 'tv'): Promise<Genre[]> {
    const response = await fetchFromTMDB<{ genres: Genre[] }>(`/genre/${type}/list`);
    return response.genres;
}

export async function searchMulti(query: string, page: number = 1): Promise<PaginatedResponse<Media>> {
    return fetchFromTMDB<PaginatedResponse<Media>>('/search/multi', {
        query,
        page: page.toString(),
        include_adult: 'false'
    });
}
