import React from 'react';

const LocationSelector = ({ currentLocation, onLocationSelect, onClose }) => {
  const locations = [
    'Delhi NCR', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad',
    'Pune', 'Ahmedabad', 'Jaipur', 'Chandigarh', 'Lucknow', 'Indore', 'Goa', 'Kochi'
  ];

  return (
    <div className="location-modal-overlay" onClick={onClose}>
      <div className="location-modal" onClick={(e) => e.stopPropagation()}>
        <div className="location-modal-header">
          <h2>Select your location</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="location-modal-content">
          <div className="current-location">
            <strong>Current location:</strong> {currentLocation}
          </div>
          <div className="location-list">
            {locations.map((location, index) => (
              <div
                key={index}
                className={`location-item ${location === currentLocation ? 'active' : ''}`}
                onClick={() => onLocationSelect(location)}
              >
                {location}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;
