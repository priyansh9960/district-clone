import React, { useState } from 'react';

const DiningPage = ({ selectedLocation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const mockRestaurants = [
    { id: 1, name: 'The Leela Palace', cuisine: 'Fine Dining', rating: 4.8, price: '₹₹₹₹', location: 'Chanakyapuri, Delhi', image: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Leela+Palace', type: 'restaurant' },
    { id: 2, name: 'Indian Accent', cuisine: 'Modern Indian', rating: 4.9, price: '₹₹₹₹', location: 'The Lodhi, Delhi', image: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Indian+Accent', type: 'restaurant' },
    { id: 3, name: 'Starbucks', cuisine: 'Cafe', rating: 4.2, price: '₹₹', location: 'Connaught Place, Delhi', image: 'https://via.placeholder.com/300x200/45B7D1/FFFFFF?text=Starbucks', type: 'cafe' },
    { id: 4, name: 'Blue Tokai Coffee Roasters', cuisine: 'Cafe', rating: 4.5, price: '₹₹', location: 'Saket, Delhi', image: 'https://via.placeholder.com/300x200/96CEB4/FFFFFF?text=Blue+Tokai', type: 'cafe' },
    { id: 5, name: 'Bukhara', cuisine: 'North Indian', rating: 4.7, price: '₹₹₹₹', location: 'ITC Maurya, Delhi', image: 'https://via.placeholder.com/300x200/FFEAA7/000000?text=Bukhara', type: 'restaurant' },
    { id: 6, name: 'Chaayos', cuisine: 'Cafe', rating: 4.1, price: '₹', location: 'Multiple Locations', image: 'https://via.placeholder.com/300x200/DDA0DD/FFFFFF?text=Chaayos', type: 'cafe' },
  ];

  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsSearching(true);
    if (query.trim() === '') {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    const filtered = mockRestaurants.filter((place) =>
      place.name.toLowerCase().includes(query.toLowerCase()) ||
      place.cuisine.toLowerCase().includes(query.toLowerCase()) ||
      place.type.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  };

  return (
    <div className="dining-page">
      <div className="container">
        <div className="dining-search-section">
          <h1 className="dining-title">Search for restaurants & cafes</h1>
          <div className="dining-search-container">
            <input
              type="text"
              placeholder="Search for 'Asian Restaurants' or 'Cafe'"
              className="dining-search-input"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <div className="location-info">📍 {selectedLocation}</div>
        </div>

        {isSearching && (
          <div className="search-results-section">
            <h2 className="results-title">
              {searchResults.length > 0 ? `Found ${searchResults.length} results for "${searchQuery}"` : `No results found for "${searchQuery}"`}
            </h2>
            {searchResults.length > 0 && (
              <div className="dining-results-grid">
                {searchResults.map((place) => (
                  <div key={place.id} className="dining-card">
                    <div className="dining-card-image">
                      <img
                        src={place.image}
                        alt={place.name}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200/cccccc/ffffff?text=No+Image';
                        }}
                      />
                    </div>
                    <div className="dining-card-content">
                      <h3 className="dining-card-title">{place.name}</h3>
                      <p className="dining-cuisine">{place.cuisine}</p>
                      <div className="dining-card-details">
                        <span className="rating">⭐ {place.rating}</span>
                        <span className="price">{place.price}</span>
                      </div>
                      <p className="dining-location">📍 {place.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!isSearching && (
          <div className="dining-default-content">
            <div className="dining-categories">
              <h2>Popular Categories</h2>
              <div className="category-grid">
                <div className="category-card" onClick={() => handleSearch('restaurant')}>
                  <div className="category-icon">🍽️</div>
                  <span>Restaurants</span>
                </div>
                <div className="category-card" onClick={() => handleSearch('cafe')}>
                  <div className="category-icon">☕</div>
                  <span>Cafes</span>
                </div>
                <div className="category-card" onClick={() => handleSearch('bar')}>
                  <div className="category-icon">🍺</div>
                  <span>Bars</span>
                </div>
                <div className="category-card" onClick={() => handleSearch('bakery')}>
                  <div className="category-icon">🥐</div>
                  <span>Bakeries</span>
                </div>
              </div>
            </div>

            <div className="trending-restaurants">
              <h2>Trending in {selectedLocation}</h2>
              <div className="dining-results-grid">
                {mockRestaurants.slice(0, 4).map((place) => (
                  <div key={place.id} className="dining-card">
                    <div className="dining-card-image">
                      <img
                        src={place.image}
                        alt={place.name}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200/cccccc/ffffff?text=No+Image';
                        }}
                      />
                    </div>
                    <div className="dining-card-content">
                      <h3 className="dining-card-title">{place.name}</h3>
                      <p className="dining-cuisine">{place.cuisine}</p>
                      <div className="dining-card-details">
                        <span className="rating">⭐ {place.rating}</span>
                        <span className="price">{place.price}</span>
                      </div>
                      <p className="dining-location">📍 {place.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiningPage;
