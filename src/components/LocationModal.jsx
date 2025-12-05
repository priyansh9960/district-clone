import React, { useState } from 'react';

const LocationModal = ({ currentLocation, onLocationSelect, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllStates, setShowAllStates] = useState(false);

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
          
          <div className="use-current-location">
            <span className="location-icon">📍</span>
            <span>Use Current Location</span>
          </div>
          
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
