import axios from "axios";
import { Movie, MovieCredits, MovieVideo, Actor, Genre } from "@/types";
import { MOCK_MOVIES, MOCK_CREDITS, MOCK_VIDEOS, MOCK_ACTORS, MOCK_GENRES } from "./mockData";

// Utility to get the API Key safely on the server side
async function getApiKey(): Promise<string | null> {
  const DEFAULT_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyODc4ZjI3NDEwNjVhMWJlYTVjMDM5YjM3ZjViMTBkNyIsIm5iZiI6MTc2OTg2MzgzMS43MTEsInN1YiI6IjY5N2RmYTk3ZTk2NWZkZjJlODcxOWJkZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.vrMDSnqEMnDyMWJdMPd1Y_GnNFgWhIoE13HbXdrcHzU";

  if (typeof window !== "undefined") {
    // Client side fallback
    const match = document.cookie.match(new RegExp("(^| )tmdb_api_key=([^;]+)"));
    if (match) return decodeURIComponent(match[2]);
    return process.env.NEXT_PUBLIC_TMDB_API_KEY || DEFAULT_TOKEN;
  }

  try {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    const cookieKey = cookieStore.get("tmdb_api_key")?.value;
    if (cookieKey) return cookieKey;
  } catch (e) {
    // Ignore errors outside of request context (like build time)
  }

  return process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY || DEFAULT_TOKEN;
}

// Function to construct Axios request configuration dynamically based on the key type
async function getAxiosConfig() {
  const key = await getApiKey();
  if (!key) return null;

  const config: { params: Record<string, string>; headers: Record<string, string> } = {
    params: { language: "en-US" },
    headers: {},
  };

  if (key.length > 50) {
    // It's a TMDB Read Access Token
    config.headers["Authorization"] = `Bearer ${key}`;
  } else {
    // It's a standard short API Key
    config.params["api_key"] = key;
  }

  return config;
}

const BASE_URL = "https://api.themoviedb.org/3";

export async function isTMDBConnected(): Promise<boolean> {
  const config = await getAxiosConfig();
  if (!config) return false;

  try {
    // Test the key with a fast, lightweight endpoint
    await axios.get(`${BASE_URL}/genre/movie/list`, {
      ...config,
      timeout: 3000,
    });
    return true;
  } catch {
    return false;
  }
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const config = await getAxiosConfig();
  if (!config) return MOCK_MOVIES;

  try {
    const res = await axios.get(`${BASE_URL}/trending/movie/day`, config);
    return res.data.results;
  } catch (error) {
    console.error("TMDB getTrendingMovies error, falling back to mock data:", error);
    return MOCK_MOVIES;
  }
}

export async function getPopularMovies(page = 1): Promise<Movie[]> {
  const config = await getAxiosConfig();
  if (!config) return MOCK_MOVIES;

  try {
    const res = await axios.get(`${BASE_URL}/movie/popular`, {
      ...config,
      params: { ...config.params, page: String(page) },
    });
    return res.data.results;
  } catch (error) {
    console.error("TMDB getPopularMovies error, falling back to mock data:", error);
    return MOCK_MOVIES;
  }
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const config = await getAxiosConfig();
  if (!config) return [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average);

  try {
    const res = await axios.get(`${BASE_URL}/movie/top_rated`, config);
    return res.data.results;
  } catch (error) {
    console.error("TMDB getTopRatedMovies error, falling back to mock data:", error);
    return [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average);
  }
}

export async function getMovieDetails(id: number): Promise<Movie> {
  const config = await getAxiosConfig();
  if (!config) {
    const mock = MOCK_MOVIES.find((m) => m.id === id);
    if (mock) return mock;
    // Return a dynamically generated movie info if searching for items not in mock database
    return {
      id,
      title: `Movie Details Demo (${id})`,
      overview: "Detailed description is only available in active TMDB mode or for featured movies. Please connect your TMDB API key to search and view all movies.",
      poster_path: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600",
      backdrop_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200",
      release_date: "2024-01-01",
      vote_average: 7.0,
      vote_count: 100,
      genres: [{ id: 28, name: "Action" }],
      runtime: 120,
    };
  }

  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}`, config);
    return res.data;
  } catch (error) {
    console.error(`TMDB getMovieDetails (${id}) error, falling back to mock data:`, error);
    const mock = MOCK_MOVIES.find((m) => m.id === id);
    if (mock) return mock;
    throw error;
  }
}

export async function getMovieCredits(id: number): Promise<MovieCredits> {
  const config = await getAxiosConfig();
  if (!config) {
    return MOCK_CREDITS[id] || { cast: [], crew: [] };
  }

  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}/credits`, config);
    return res.data;
  } catch (error) {
    console.error(`TMDB getMovieCredits (${id}) error, falling back to mock data:`, error);
    return MOCK_CREDITS[id] || { cast: [], crew: [] };
  }
}

export async function getMovieVideos(id: number): Promise<MovieVideo[]> {
  const config = await getAxiosConfig();
  if (!config) {
    return MOCK_VIDEOS[id] || [];
  }

  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}/videos`, config);
    return res.data.results.filter(
      (v: any) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
    );
  } catch (error) {
    console.error(`TMDB getMovieVideos (${id}) error, falling back to mock:`, error);
    return MOCK_VIDEOS[id] || [];
  }
}

export async function getSimilarMovies(id: number): Promise<Movie[]> {
  const config = await getAxiosConfig();
  if (!config) {
    return MOCK_MOVIES.filter((m) => m.id !== id);
  }

  try {
    const res = await axios.get(`${BASE_URL}/movie/${id}/similar`, config);
    return res.data.results;
  } catch (error) {
    console.error(`TMDB getSimilarMovies (${id}) error, falling back to mock:`, error);
    return MOCK_MOVIES.filter((m) => m.id !== id);
  }
}

export async function getPopularActors(page = 1): Promise<Actor[]> {
  const config = await getAxiosConfig();
  if (!config) return MOCK_ACTORS;

  try {
    const res = await axios.get(`${BASE_URL}/person/popular`, {
      ...config,
      params: { ...config.params, page: String(page) },
    });
    return res.data.results;
  } catch (error) {
    console.error("TMDB getPopularActors error, falling back to mock:", error);
    return MOCK_ACTORS;
  }
}

export async function getMoviesByGenre(genreId: number, page = 1): Promise<Movie[]> {
  const config = await getAxiosConfig();
  if (!config) {
    return MOCK_MOVIES.filter((m) => m.genre_ids?.includes(genreId));
  }

  try {
    const res = await axios.get(`${BASE_URL}/discover/movie`, {
      ...config,
      params: {
        ...config.params,
        with_genres: String(genreId),
        page: String(page),
        sort_by: "popularity.desc",
      },
    });
    return res.data.results;
  } catch (error) {
    console.error(`TMDB getMoviesByGenre (${genreId}) error, falling back to mock:`, error);
    return MOCK_MOVIES.filter((m) => m.genre_ids?.includes(genreId));
  }
}

export async function searchMovies(query: string, page = 1): Promise<Movie[]> {
  if (!query) return [];
  const config = await getAxiosConfig();
  if (!config) {
    return MOCK_MOVIES.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase())
    );
  }

  try {
    const res = await axios.get(`${BASE_URL}/search/movie`, {
      ...config,
      params: { ...config.params, query, page: String(page) },
    });
    return res.data.results;
  } catch (error) {
    console.error(`TMDB searchMovies (${query}) error, falling back to mock:`, error);
    return MOCK_MOVIES.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export async function searchAll(query: string): Promise<{ movies: Movie[]; actors: Actor[] }> {
  if (!query) return { movies: [], actors: [] };
  const config = await getAxiosConfig();

  if (!config) {
    const filteredMovies = MOCK_MOVIES.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase())
    );
    const filteredActors = MOCK_ACTORS.filter((a) =>
      a.name.toLowerCase().includes(query.toLowerCase())
    );
    return { movies: filteredMovies, actors: filteredActors };
  }

  try {
    const [movieRes, actorRes] = await Promise.all([
      axios.get(`${BASE_URL}/search/movie`, {
        ...config,
        params: { ...config.params, query },
      }),
      axios.get(`${BASE_URL}/search/person`, {
        ...config,
        params: { ...config.params, query },
      }),
    ]);
    return {
      movies: movieRes.data.results.slice(0, 8),
      actors: actorRes.data.results.slice(0, 8),
    };
  } catch (error) {
    console.error(`TMDB searchAll (${query}) error, falling back to mock:`, error);
    const filteredMovies = MOCK_MOVIES.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase())
    );
    const filteredActors = MOCK_ACTORS.filter((a) =>
      a.name.toLowerCase().includes(query.toLowerCase())
    );
    return { movies: filteredMovies, actors: filteredActors };
  }
}

export function getTMDBImageUrl(path: string | null, size: "w500" | "original" = "w500"): string {
  if (!path) return "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600";
  if (path.startsWith("http")) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
