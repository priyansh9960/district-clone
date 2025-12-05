import React, { useState, useEffect } from 'react';
import { searchMovies, fetchPopularMovies } from '../services/omdbApi';
import Card from './Card';
import Section from './Section';
import Banner from './Banner';
import { useLocation, useNavigate } from 'react-router-dom';

const MoviesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [weekly, setWeekly] = useState([]);
  const [weeklyLoading, setWeeklyLoading] = useState(false);
  const [weeklyError, setWeeklyError] = useState(null);
  const [inTheatres, setInTheatres] = useState([]);
  const [theatresLoading, setTheatresLoading] = useState(false);
  const [theatresError, setTheatresError] = useState(null);
  const location = useLocation();
  const [bannerImages, setBannerImages] = useState([]);
  const [bannerLoading, setBannerLoading] = useState(false);
  const navigate = useNavigate();

  async function loadWeeklyReleases() {
    setWeeklyLoading(true);
    setWeeklyError(null);
    try {
      const titles = ['Dune', 'No Time to Die', 'Shang-Chi', 'Eternals', 'The Batman', 'Top Gun: Maverick'];
      const results = await Promise.all(
        titles.map(async (t) => {
          const res = await searchMovies(t, 1);
          if (res.error) return null;
          const m = res.movies && res.movies[0];
          if (!m) return null;
          return {
            imdbID: m.imdbID,
            title: m.Title,
            subtitle: m.Year,
            image: m.Poster !== 'N/A' ? m.Poster : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23E23744"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">No Poster</text></svg>',
            type: 'movie',
            year: m.Year
          };
        })
      );
      setWeekly(results.filter(Boolean));
    } catch (err) {
      setWeeklyError('Failed to load releases.');
    } finally {
      setWeeklyLoading(false);
    }
  }

  async function loadOnlyInTheatres() {
    setTheatresLoading(true);
    setTheatresError(null);
    try {
      const titles = ['Kalki 2898 AD', 'Jawan', 'Pathaan', 'Animal', 'Gadar 2', 'Salaar'];
      const results = await Promise.all(
        titles.map(async (t) => {
          const res = await searchMovies(t, 1);
          if (res.error) return null;
          const m = res.movies && res.movies[0];
          if (!m) return null;
          return {
            imdbID: m.imdbID,
            title: m.Title,
            subtitle: m.Year,
            image: m.Poster !== 'N/A' ? m.Poster : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23E23744"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">No Poster</text></svg>',
            type: 'movie',
            year: m.Year
          };
        })
      );
      setInTheatres(results.filter(Boolean));
    } catch (err) {
      setTheatresError('Failed to load theatres.');
    } finally {
      setTheatresLoading(false);
    }
  }

  useEffect(() => { loadPopularMovies(); }, []);
  useEffect(() => { loadWeeklyReleases(); }, []);
  useEffect(() => { loadOnlyInTheatres(); }, []);
  useEffect(() => { loadMovieBanners(); }, []);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.setMovieBanners = (links) => {
        try { localStorage.setItem('movieBannerLinks', JSON.stringify(links)); } catch {}
        setBannerImages(Array.isArray(links) ? links.slice(0, 5) : []);
      };
    }
  }, []);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) { setSearchQuery(q); handleSearch(q); }
  }, [location.search]);

  const loadPopularMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await searchMovies('movie', 1);
      if (result.error) {
        setError(result.error);
        setMovies([]);
        return;
      }
      if (result.movies.length > 0) {
        const transformed = result.movies.map(movie => ({
          imdbID: movie.imdbID,
          title: movie.Title,
          subtitle: movie.Year,
          image: movie.Poster !== 'N/A' ? movie.Poster : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23E23744"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">No Poster</text></svg>',
          type: 'movie',
          year: movie.Year
        }));
        setMovies(transformed);
        setTotalResults(result.totalResults);
      } else {
        setError('No movies found. Please try again.');
      }
    } catch (err) {
      setError('Failed to load movies. Please check your API key and internet connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadMovieBanners = async () => {
    setBannerLoading(true);
    try {
      let stored = [];
      try { stored = JSON.parse(localStorage.getItem('movieBannerLinks') || '[]') || []; } catch {}
      let imgs = Array.isArray(stored) && stored.length ? stored.slice(0,5) : [];
      if (!imgs.length) {
        const popular = await fetchPopularMovies();
        imgs = (popular || [])
          .map((m) => (m?.Poster && m.Poster !== 'N/A' ? m.Poster : null))
          .filter(Boolean)
          .slice(0, 5);
      }
      setBannerImages(imgs.length ? imgs : []);
    } catch (err) {
      setBannerImages([]);
    } finally {
      setBannerLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) { loadPopularMovies(); return; }
    setLoading(true);
    setError(null);
    try {
      const result = await searchMovies(query, 1);
      if (result.error) {
        setError(result.error);
        setMovies([]);
      } else {
        const transformed = result.movies.map(movie => ({
          imdbID: movie.imdbID,
          title: movie.Title,
          subtitle: movie.Year,
          image: movie.Poster !== 'N/A' ? movie.Poster : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23E23744"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">No Poster</text></svg>',
          type: 'movie',
          year: movie.Year
        }));
        setMovies(transformed);
        setTotalResults(result.totalResults);
      }
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => { e.preventDefault(); handleSearch(searchQuery); };
  const handleCardClick = (movie) => {
    if (!movie || !movie.title) return;
    const slug = movie.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    navigate(`/movies/${slug}`, { state: { item: movie } });
  };

  

  return (
    <div className="movies-page">
      <div className="container">
        <Banner images={bannerImages} mode="swiper" />
        <Section title="This Week's Releases">
          {weeklyLoading ? (
            <div className="loading-container"><div className="spinner"></div><p>Loading movies...</p></div>
          ) : weeklyError ? (
            <div className="movies-error"><strong>⚠️ Error:</strong> {weeklyError}</div>
          ) : (
            <div className="movie-grid">
              {weekly.slice(0,6).map((movie, index) => (
                <Card key={movie.imdbID || index} item={movie} onClick={() => handleCardClick(movie)} />
              ))}
            </div>
          )}
        </Section>

        <Section title="Only in Theatres">
          {theatresLoading ? (
            <div className="loading-container"><div className="spinner"></div><p>Loading movies...</p></div>
          ) : theatresError ? (
            <div className="movies-error"><strong>⚠️ Error:</strong> {theatresError}</div>
          ) : (
            <div className="movie-grid">
              {inTheatres.slice(0,6).map((movie, index) => (
                <Card key={movie.imdbID || index} item={movie} onClick={() => handleCardClick(movie)} />
              ))}
            </div>
          )}
        </Section>

        {error && (
          <div className="movies-error">
            <strong>⚠️ Error:</strong> {error}
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading movies...</p>
          </div>
        ) : movies.length > 0 ? (
          <>
            <Section title={searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies'}>
              <div className="movie-grid">
                {movies.map((movie, index) => (
                  <Card key={movie.imdbID || index} item={movie} onClick={() => handleCardClick(movie)} />
                ))}
              </div>
            </Section>
            {totalResults > movies.length && (
              <div className="movies-pagination">
                <p>Showing {movies.length} of {totalResults} results</p>
                <button className="btn btn-primary" onClick={() => console.log('Load more movies')}>Load More</button>
              </div>
            )}
          </>
        ) : !loading && (
          <div className="movies-empty">
            <p>No movies found. Try searching for a movie title.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoviesPage;
