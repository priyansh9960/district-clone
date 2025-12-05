import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ selectedLocation, onLocationClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [logoIdx, setLogoIdx] = useState(0);
  const logoCandidates = [
    process.env.PUBLIC_URL + '/logo.svg',
  ];
  const [showMenu, setShowMenu] = useState(false);

  const getUser = () => {
    try { return JSON.parse(localStorage.getItem('authUser')) || null; } catch { return null; }
  };
  const [user, setUser] = useState(getUser());
  const isLoggedIn = !!(user && user.isAuthenticated);

  useEffect(() => {
    const onStorage = () => setUser(getUser());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const onProfileClick = () => {
    if (isLoggedIn) {
      if (typeof window.__openProfileSidebar === 'function') { window.__openProfileSidebar(); return; }
      setShowMenu((v) => !v);
    } else { navigate('/auth'); }
  };

  const logout = () => {
    try { localStorage.removeItem('authUser'); } catch {}
    setShowMenu(false);
    navigate(0);
  };
  
  const locParts = String(selectedLocation || '').split(',');
  const city = (locParts[0] || selectedLocation || 'Mumbai').trim();
  const state = (locParts[1] || 'Maharashtra').trim();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="nav-left">
            <Link to="/" className="logo-container">
              <img
                src={logoCandidates[logoIdx]}
                alt="App Logo"
                className="brand-logo"
                onError={(e) => {
                  if (logoIdx < logoCandidates.length - 1) {
                    setLogoIdx(logoIdx + 1);
                  } else {
                    e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40"><rect width="120" height="40" rx="6" fill="%23E23744"/><text x="60" y="22" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">Logo</text></svg>';
                  }
                }}
              />
            </Link>
            <div className="location-selector" onClick={onLocationClick} aria-label="Change location">
              <span className="location-icon-svg" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s-7-6.5-7-11a7 7 0 1 1 14 0c0 4.5-7 11-7 11z" stroke="#5B3FFB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="11" r="3" stroke="#5B3FFB" strokeWidth="2"/>
                </svg>
              </span>
              <div className="location-texts">
                <div className="location-primary">{city}</div>
                <div className="location-secondary">{state}</div>
              </div>
            </div>
          </div>
          
          <ul className="nav-links">
            <li><Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>For you</Link></li>
            <li><Link to="/dining" className={`nav-link ${location.pathname === '/dining' ? 'active' : ''}`}>Dining</Link></li>
            <li><Link to="/events" className={`nav-link ${location.pathname === '/events' ? 'active' : ''}`}>Events</Link></li>
            <li><Link to="/movies" className={`nav-link ${location.pathname === '/movies' ? 'active' : ''}`}>Movies</Link></li>
            <li><Link to="/activities" className={`nav-link ${location.pathname === '/activities' ? 'active' : ''}`}>Activities</Link></li>
            <li><Link to="/stores" className={`nav-link ${location.pathname === '/stores' ? 'active' : ''}`}>Stores</Link></li>
          </ul>
          
          <div className="nav-right">
            <button className="icon-btn search-btn" title="Search" aria-label="Search" onClick={() => {
              if (typeof window.__openSearchSidebar === 'function') { window.__openSearchSidebar(); return; }
              navigate('/movies');
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="7" stroke="#5B3FFB" strokeWidth="2"/>
                <path d="M20 20l-3.5-3.5" stroke="#5B3FFB" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="icon-btn profile-btn" onClick={onProfileClick} title={isLoggedIn ? 'Profile' : 'Login'} aria-label={isLoggedIn ? 'Profile' : 'Login'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" fill="#ffffff"/>
                <path d="M4 20c0-3.5 4-6 8-6s8 2.5 8 6" fill="#ffffff"/>
              </svg>
            </button>
            {isLoggedIn && showMenu && (
              <div className="profile-menu">
                <div className="profile-meta">
                  <div className="profile-title">Logged in</div>
                  <div className="profile-sub">{user.countryCode || '+91'} {user.phone}</div>
                </div>
                <button className="btn btn-outline" onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
