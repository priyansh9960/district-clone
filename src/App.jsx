import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import './App.css';

// Import components
import Navbar from './components/Navbar';
import SearchSidebar from './components/SearchSidebar';
import ProfileSidebar from './components/ProfileSidebar';
import LocationModal from './components/LocationModal';
import Banner from './components/Banner';
import Section from './components/Section';
import Card from './components/Card';
import ArtistCard from './components/ArtistCard';
import Footer from './components/Footer';
import DiningPage from './components/DiningPage';
import MovieDetailPage from './components/MovieDetailPage';
import EventCategoryPage from './components/EventCategoryPage';
import SeatSelectionPage from './components/SeatSelectionPage';
import BookingConfirmationPage from './components/BookingConfirmationPage';
import PaymentPage from './components/PaymentPage';
import TicketPage from './components/TicketPage';
import BookingsPage from './components/BookingsPage';
import SupportForm from './components/SupportForm';
import AuthPage from './components/AuthPage';
import MoviesPage from './components/MoviesPage';
import ActivitiesBanner from './components/ActivitiesBanner';
import ActivityDetailPage from './components/ActivityDetailPage';

// Import data
import { initialData } from './data/mockData';

function HomePage() {
  const [data, setData] = useState(initialData);
  const navigate = useNavigate();
  const [loadingMovies, setLoadingMovies] = useState(false);
  const [moviesFromAPI, setMoviesFromAPI] = useState({});

  // Fetch movies from OMDB API for movie sections
  useEffect(() => {
    const fetchMoviesForHomePage = async () => {
      setLoadingMovies(true);
      try {
        const { searchMovies } = await import('./services/omdbApi');
        
        // Fetch movies for different sections
        const movieSearches = {
          hitsFromPreviousWeeks: ['Inception', 'The Dark Knight', 'Interstellar', 'Pulp Fiction', 'The Matrix', 'Fight Club'],
          premieringThisWeek: ['Dune', 'No Time to Die', 'Shang-Chi'],
          threeDMovies: ['Avatar', 'Gravity', 'Life of Pi']
        };

        const fetchedMovies = {};
        
        for (const [section, titles] of Object.entries(movieSearches)) {
          try {
            const results = await Promise.all(
              titles.map(async (title) => {
                const searchResult = await searchMovies(title, 1);
                // Check for API key errors
                if (searchResult.error && searchResult.error.toLowerCase().includes('api key')) {
                  console.error(`API Key Error for ${section}:`, searchResult.error);
                  return null;
                }
                if (searchResult.movies && searchResult.movies.length > 0) {
                  const movie = searchResult.movies[0];
                  return {
                    title: movie.Title,
                    subtitle: `${movie.Year}`,
                    image: movie.Poster !== 'N/A' ? movie.Poster : `https://via.placeholder.com/200x280/E23744/ffffff?text=${encodeURIComponent(movie.Title)}`,
                    type: 'movie',
                    imdbID: movie.imdbID,
                    year: movie.Year
                  };
                }
                return null;
              })
            );
            fetchedMovies[section] = results.filter(m => m !== null);
          } catch (err) {
            console.error(`Error fetching movies for ${section}:`, err);
          }
        }
        
        setMoviesFromAPI(fetchedMovies);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoadingMovies(false);
      }
    };

    fetchMoviesForHomePage();
  }, []);

  useEffect(() => {
    const savedData = localStorage.getItem('districtData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('districtData', JSON.stringify(data));
  }, [data]);

  // Merge API movies with mock data
  const getDisplayData = (sectionKey) => {
    if (moviesFromAPI[sectionKey] && moviesFromAPI[sectionKey].length > 0) {
      return moviesFromAPI[sectionKey];
    }
    return data[sectionKey] || [];
  };

  const handleCardClick = (item) => {
    if (item && item.type === 'movie') {
      const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      navigate(`/movies/${slug}`, { state: { item } });
      return;
    }
    console.log('Card clicked:', item);
  };

  const handleArtistClick = (artist) => {
    console.log('Artist clicked:', artist);
  };

  return (
    <div>
      <div className="banner-container-wrapper">
        {/* Static, single banner on the For you (home) page */}
        <Banner mode="static" images={[process.env.PUBLIC_URL + '/image.png']} />
      </div>
      <div className="container">

        <Section title="Hits from previous weeks">
          <div className="card-grid">
            {getDisplayData('hitsFromPreviousWeeks').map((item, index) => (
              <Card key={item.imdbID || index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
          {loadingMovies && <p style={{textAlign: 'center', padding: '20px'}}>Loading movies from OMDB...</p>}
        </Section>

        <Section title="Crowd Favourite Activities">
          <div className="card-grid">
            {data.crowdFavouriteActivities.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Sports Mania Timeless Hits movies">
          <div className="card-grid">
            {data.sportsManiaTimelessHits.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="India's Top Events">
          <div className="card-grid">
            {data.indiasTopEvents.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Top Marathi movies near you">
          <div className="card-grid">
            {data.topMarathiMovies.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>


        <Section title="Premiering this week">
          <div className="card-grid">
            {getDisplayData('premieringThisWeek').map((item, index) => (
              <Card key={item.imdbID || index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Discover the best of Music Events">
          <div className="card-grid">
            {data.musicEvents.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Experience in 3D movies">
          <div className="card-grid">
            {getDisplayData('threeDMovies').map((item, index) => (
              <Card key={item.imdbID || index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Best of Nightlife">
          <div className="card-grid">
            {data.nightlife.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Best in Comedy">
          <div className="card-grid">
            {data.comedy.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>

        <Section title="Happening this week">
          <div className="card-grid">
            {data.happeningThisWeek.map((item, index) => (
              <Card key={index} item={item} onClick={() => handleCardClick(item)} />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function App() {
  const [selectedLocation, setSelectedLocation] = useState('Mumbai, Maharashtra');
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  useEffect(() => {
    const savedLocation = localStorage.getItem('selectedLocation');
    if (savedLocation) {
      setSelectedLocation(savedLocation);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedLocation', selectedLocation);
  }, [selectedLocation]);

  const handleLocationChange = (location) => {
    setSelectedLocation(location);
    setShowLocationModal(false);
  };

  return (
    <Router>
      <div className="App">
        <Navbar
          selectedLocation={selectedLocation}
          onLocationClick={() => setShowLocationModal(true)}
        />
        {typeof window !== 'undefined' && (window.__openSearchSidebar = () => setShowSearch(true))}
        {typeof window !== 'undefined' && (window.__openProfileSidebar = () => setShowProfile(true))}

        {showLocationModal && (
          <LocationModal
            currentLocation={selectedLocation}
            onLocationSelect={handleLocationChange}
            onClose={() => setShowLocationModal(false)}
          />
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dining" element={<DiningPage selectedLocation={selectedLocation} />} />
          <Route path="/events" element={<>
            <Banner images={[
              process.env.PUBLIC_URL + '/events/goat.svg',
              process.env.PUBLIC_URL + '/events/circoloco.svg',
              process.env.PUBLIC_URL + '/events/bachelorette.svg',
              process.env.PUBLIC_URL + '/events/ppop.svg'
            ]} />
            <div className="container">
              <Section title="Explore Events">
                <div className="events-grid">
                  {[
                    { title: 'Music', icon: '🎸' },
                    { title: 'Nightlife', icon: '🪩' },
                    { title: 'Comedy', icon: '🎤' },
                    { title: 'Sports', icon: '🏟️' },
                    { title: 'Performances', icon: '🎭' },
                    { title: 'Food & Drinks', icon: '🍽️' },
                    { title: 'Fests & Fairs', icon: '🎪' },
                    { title: 'Social Mixers', icon: '🥂' },
                    { title: 'Screenings', icon: '📽️' },
                    { title: 'Fitness', icon: '🏋️' },
                    { title: 'Art Exhibitions', icon: '🗿' },
                    { title: 'Conferences', icon: '🎙️' },
                    { title: 'Expos', icon: '🛍️' },
                    { title: 'Open Mics', icon: '🎙️' },
                  ].map((cat, idx) => (
                    <Link key={idx} to={`/events/category/${cat.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} className="event-card">
                      <div className="event-card-inner">
                        <div className="event-icon" aria-hidden="true">{cat.icon}</div>
                        <div className="event-title">{cat.title.toUpperCase()}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Section>
              <Section title="Artists in your District">
                <div className="artist-grid">
                  {(JSON.parse(localStorage.getItem('districtData') || 'null')?.artists || initialData.artists).map((artist, index) => (
                    <ArtistCard key={index} artist={artist} />
                  ))}
                </div>
              </Section>
            </div>
          </>} />
          <Route path="/events/category/:slug" element={<EventCategoryPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/:slug" element={<MovieDetailPage />} />
          <Route path="/booking/:slug/:cinemaId/:dateIndex/:timeIndex" element={<SeatSelectionPage />} />
          <Route path="/confirm" element={<BookingConfirmationPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/ticket" element={<TicketPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/support" element={<SupportForm />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/activities" element={<><div className="banner-container-wrapper"><ActivitiesBanner /></div><div className="container"><h1>Activities</h1></div></>} />
          <Route path="/activities/:id" element={<ActivityDetailPage />} />
          <Route path="/stores" element={<div className="container"><h1>Stores Page - Coming Soon</h1></div>} />
        </Routes>

        {showSearch && (
          <SearchSidebar onClose={() => setShowSearch(false)} />
        )}
        {showProfile && (
          <ProfileSidebar onClose={() => setShowProfile(false)} />
        )}

        <Footer />
      </div>
    </Router>
  );
}

export default App;
