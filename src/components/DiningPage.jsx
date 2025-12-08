import React, { useState } from 'react';

const DiningPage = ({ selectedLocation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [coords, setCoords] = useState(null);
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);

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

  const haversineKm = (lat1, lon1, lat2, lon2) => {
    const toRad = (v) => v * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const useMyLocation = async () => {
    setNearbyLoading(true);
    const getNearby = async (lat, lon) => {
      setCoords({ lat, lon });
      try {
        const query = `[out:json][timeout:25];node(around:4000,${lat},${lon})["amenity"~"restaurant|cafe|fast_food"];out body;`;
        const res = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `data=${encodeURIComponent(query)}`
        });
        const data = await res.json();
        const list = (data.elements || []).map((el) => {
          const lat2 = el.lat || (el.center && el.center.lat) || lat;
          const lon2 = el.lon || (el.center && el.center.lon) || lon;
          const name = (el.tags && el.tags.name) || 'Unnamed';
          const cuisine = (el.tags && el.tags.cuisine) || '';
          const type = (el.tags && el.tags.amenity) || 'restaurant';
          const addr = ((el.tags && el.tags['addr:street']) || '') + ((el.tags && el.tags['addr:city']) ? ` • ${el.tags['addr:city']}` : '');
          return {
            id: el.id,
            name,
            cuisine: cuisine || type,
            rating: (Math.random() * 1.5 + 3.2).toFixed(1),
            price: '₹₹',
            location: addr || 'Nearby',
            image: `https://via.placeholder.com/300x200/ede9fe/0f172a?text=${encodeURIComponent(name)}`,
            distance: haversineKm(lat, lon, lat2, lon2)
          };
        }).sort((a, b) => a.distance - b.distance);
        setNearbyPlaces(list);
      } catch (e) {
        setNearbyPlaces([]);
      }
      setNearbyLoading(false);
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => getNearby(pos.coords.latitude, pos.coords.longitude),
        async () => {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(selectedLocation)}&format=json&limit=1`);
            const arr = await res.json();
            const lat = Number(arr?.[0]?.lat || 19.0760);
            const lon = Number(arr?.[0]?.lon || 72.8777);
            await getNearby(lat, lon);
          } catch {
            await getNearby(19.0760, 72.8777);
          }
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
      );
    } else {
      await getNearby(19.0760, 72.8777);
    }
  };

  return (
    <div className="dining-page">
      <div className="container">
        <div className="dining-search-section">
          <h1 className="dining-title">Discover restaurants, explore menus, book tables - all in one place</h1>
          <div className="dining-search-container">
            <input
              type="text"
              placeholder="Search for a restaurant name"
              className="dining-search-input"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <div className="location-info">📍 {selectedLocation}</div>
          <div className="dining-geo-actions">
            <button className="btn-outline" onClick={useMyLocation}>{nearbyLoading ? 'Locating...' : 'Use my location'}</button>
          </div>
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

        {nearbyPlaces.length > 0 && (
          <>
            <div className="dining-section-title">Nearby Restaurants</div>
            <div className="dining-results-grid">
              {nearbyPlaces.slice(0, 12).map((place) => (
                <div key={place.id} className="dining-card">
                  <div className="dining-card-image">
                    <img src={place.image} alt={place.name} onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200/cccccc/ffffff?text=No+Image'; }} />
                  </div>
                  <div className="dining-card-content">
                    <h3 className="dining-card-title">{place.name}</h3>
                    <p className="dining-cuisine">{place.cuisine}</p>
                    <div className="dining-card-details">
                      <span className="rating">⭐ {place.rating}</span>
                      <span className="price">{place.price}</span>
                      <span className="distance">{place.distance.toFixed(1)} km</span>
                    </div>
                    <p className="dining-location">📍 {place.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!isSearching && (
          <div className="dining-default-content">
            <div className="dining-section-title">Enjoy iconic District specials</div>
            <div className="dining-specials-grid">
              {[{
                title: 'Signature packages',
                sub: 'Curated menus & selections across the best spots in town',
                img: 'https://picsum.photos/seed/signature/240/260'
              },{
                title: 'Peak hour booking',
                sub: 'Skip the queue - priority entry at top restaurants',
                img: 'https://picsum.photos/seed/peak/240/260'
              },{
                title: 'On-the-house',
                sub: 'Complimentary delights along with your favourite meals',
                img: 'https://picsum.photos/seed/house/240/260'
              }].map((card, i) => (
                <div key={i} className="polaroid-card">
                  <div className="polaroid-image">
                    <img src={card.img} alt={card.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/240x260/ede9fe/0f172a?text=Food'; }} />
                  </div>
                  <div className="polaroid-caption">
                    <div className="polaroid-title">{card.title}</div>
                    <div className="polaroid-sub">{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="dining-section-title">Grab great deals and unlock extra savings</div>
            <div className="dining-deals-grid">
              {[{
                title: 'Up to 50% OFF',
                sub: 'Get more for less on your dining bill',
                img: 'https://picsum.photos/seed/offers/240/260'
              },{
                title: 'Buffets',
                sub: 'Indulge in incredible buffets - Book now, eat more, pay less!',
                img: 'https://picsum.photos/seed/buffet/240/260'
              }].map((card, i) => (
                <div key={i} className="polaroid-card">
                  <div className="polaroid-image">
                    <img src={card.img} alt={card.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/240x260/ede9fe/0f172a?text=Dining'; }} />
                  </div>
                  <div className="polaroid-caption">
                    <div className="polaroid-title">{card.title}</div>
                    <div className="polaroid-sub">{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiningPage;
