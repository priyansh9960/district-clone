// OMDB API Service
// Use env key if available, otherwise fall back to your local key so the app works
const OMDB_API_KEY = process.env.REACT_APP_OMDB_API_KEY || '7fee0429';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

/**
 * Check if API key is configured
 * @returns {boolean} True if API key is configured
 */
export const isApiKeyConfigured = () => {
  return OMDB_API_KEY && OMDB_API_KEY !== 'demo' && OMDB_API_KEY.trim().length > 0;
};

/**
 * Get API key status message
 * @returns {string} Status message
 */
export const getApiKeyStatus = () => {
  if (!isApiKeyConfigured()) {
    return 'API key not configured. Using mock data.';
  }
  return 'API key configured.';
};

/**
 * Fetch movie by title
 * @param {string} title - Movie title
 * @param {number} year - Optional year
 * @returns {Promise<Object>} Movie data
 */
export const fetchMovieByTitle = async (title, year = null) => {
  try {
    let url = `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(title)}`;
    if (year) {
      url += `&y=${year}`;
    }
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data;
    } else {
      throw new Error(data.Error || 'Movie not found');
    }
  } catch (error) {
    console.error('Error fetching movie:', error);
    throw error;
  }
};

/**
 * Search movies by title
 * @param {string} searchTerm - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results
 */
export const searchMovies = async (searchTerm, page = 1) => {
  try {
    // Check if API key is configured
    if (!OMDB_API_KEY || OMDB_API_KEY === 'demo') {
      return {
        movies: [],
        totalResults: 0,
        currentPage: page,
        error: 'API key not configured. Please add your OMDB API key to the .env file. See OMDB_API_SETUP.md for instructions.'
      };
    }

    const url = `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}&type=movie`;
    const response = await fetch(url);
    const data = await response.json();
    
    // Check for invalid API key error
    if (data.Error && (data.Error.toLowerCase().includes('invalid api') || data.Error.toLowerCase().includes('api key'))) {
      return {
        movies: [],
        totalResults: 0,
        currentPage: page,
        error: `Invalid API key. Please check your OMDB API key in the .env file. Error: ${data.Error}`
      };
    }
    
    if (data.Response === 'True') {
      return {
        movies: data.Search || [],
        totalResults: parseInt(data.totalResults) || 0,
        currentPage: page
      };
    } else {
      return {
        movies: [],
        totalResults: 0,
        currentPage: page,
        error: data.Error
      };
    }
  } catch (error) {
    console.error('Error searching movies:', error);
    return {
      movies: [],
      totalResults: 0,
      currentPage: page,
      error: error.message
    };
  }
};

/**
 * Fetch multiple movies by titles
 * @param {Array<string>} titles - Array of movie titles
 * @returns {Promise<Array>} Array of movie data
 */
export const fetchMultipleMovies = async (titles) => {
  try {
    const promises = titles.map(title => fetchMovieByTitle(title));
    const results = await Promise.allSettled(promises);
    
    return results
      .filter(result => result.status === 'fulfilled')
      .map(result => result.value);
  } catch (error) {
    console.error('Error fetching multiple movies:', error);
    return [];
  }
};

/**
 * Transform OMDB movie data to match our card format
 * @param {Object} movie - OMDB movie object
 * @returns {Object} Transformed movie data
 */
export const transformMovieData = (movie) => {
  return {
    imdbID: movie.imdbID,
    title: movie.Title,
    subtitle: `${movie.Rated || 'N/A'} | ${movie.Language || 'N/A'}`,
    image: movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x280/E23744/ffffff?text=No+Poster',
    type: 'movie',
    year: movie.Year,
    genre: movie.Genre,
    plot: movie.Plot,
    rating: movie.imdbRating,
    director: movie.Director,
    actors: movie.Actors,
    runtime: movie.Runtime
  };
};

/**
 * Fetch popular/trending movies (using common movie titles)
 * @returns {Promise<Array>} Array of popular movies
 */
export const fetchPopularMovies = async () => {
  // List of popular movie titles to fetch
  const popularTitles = [
    'Inception',
    'The Dark Knight',
    'Interstellar',
    'Pulp Fiction',
    'The Matrix',
    'Fight Club',
    'Forrest Gump',
    'The Shawshank Redemption'
  ];
  
  return await fetchMultipleMovies(popularTitles);
};

/**
 * Fetch recent Bollywood movies
 * @returns {Promise<Array>} Array of Bollywood movies
 */
export const fetchBollywoodMovies = async () => {
  const bollywoodTitles = [
    'Dangal',
    '3 Idiots',
    'Lagaan',
    'Bajrangi Bhaijaan',
    'PK',
    'Bahubali'
  ];
  
  return await fetchMultipleMovies(bollywoodTitles);
};

