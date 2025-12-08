import React, { useState } from 'react';

const LocationModal = ({ currentLocation, onLocationSelect, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllStates, setShowAllStates] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState('');

  const popularCities = [
    { name: 'Ahmedabad', icon: '🕌' },
    { name: 'Bengaluru', icon: '🌴' },
    { name: 'Chandigarh', icon: '🏛️' },
    { name: 'Chennai', icon: '🏖️' },
    { name: 'Delhi NCR', icon: '🇮🇳' },
    { name: 'Goa', icon: '🏝️' },
    { name: 'Hyderabad', icon: '🕌' },
    { name: 'Kolkata', icon: '🚊' },
    { name: 'Mumbai', icon: '🌊' },
    { name: 'Pune', icon: '🏰' }
  ];

  const allStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
    'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
    'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands',
    'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
    'Ladakh', 'Lakshadweep', 'Puducherry'
  ];

  const handleScroll = (e) => {
    const bottom = e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
    if (bottom && !showAllStates) {
      setShowAllStates(true);
    }
  };

  const handleUseCurrentLocation = async () => {
    setLocError('');
    if (!navigator.geolocation) {
      setLocError('Location is not supported in this browser.');
      return;
    }

    const confirmed = window.confirm('Allow this site to access your current location to show relevant cities?');
    if (!confirmed) return;

    setLocLoading(true);

    const fail = () => {
      setLocLoading(false);
      setLocError('Unable to fetch your location. Please select a city manually.');
    };

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
          const data = await res.json();
          const addr = data && data.address ? data.address : {};
          const city = addr.city || addr.town || addr.village || addr.suburb || addr.state || 'Current location';
          const state = addr.state || '';
          const label = state && !String(city).includes(state) ? `${city}, ${state}` : city;
          onLocationSelect(label);
          setLocLoading(false);
        } catch (e) {
          fail();
        }
      },
      () => {
        fail();
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    );
  };

  return (
    <div className="location-modal-overlay" onClick={onClose}>
      <div className="location-modal" onClick={(e) => e.stopPropagation()}>
        <div className="location-modal-header">
          <h2>Select Location</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="location-modal-content" onScroll={handleScroll}>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search city, area or locality"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <div className="use-current-location" onClick={handleUseCurrentLocation}>
            <span className="location-icon">📍</span>
            <span>{locLoading ? 'Locating...' : 'Use Current Location'}</span>
          </div>
          {locError && (
            <div style={{ marginTop: 8, fontSize: 12, color: '#d12b38' }}>{locError}</div>
          )}
          
          <div className="popular-cities-section">
            <h3>Popular Cities</h3>
            <div className="popular-cities-grid">
              {popularCities.map((city, index) => (
                <div
                  key={index}
                  className={`city-card ${city.name === currentLocation ? 'active' : ''}`}
                  onClick={() => onLocationSelect(city.name)}
                >
                  <div className="city-icon">{city.icon}</div>
                  <div className="city-name">{city.name}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="all-cities-section">
            <h3>All Cities</h3>
            {showAllStates && (
              <div className="states-list">
                {allStates.map((state, index) => (
                  <div
                    key={index}
                    className="state-item"
                    onClick={() => onLocationSelect(state)}
                  >
                    {state}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
