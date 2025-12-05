import React from 'react';

const ArtistCard = ({ artist, onClick }) => {
  return (
    <div className="artist-card" onClick={onClick}>
      <div className="artist-image-circle">
        <img 
          src={artist.image || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23e5e7eb"/><text x="50" y="50" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="12">Artist</text></svg>'} 
          alt={artist.name}
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23e5e7eb"/><text x="50" y="50" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="12">Artist</text></svg>';
          }}
        />
      </div>
      <h3 className="artist-name">{artist.name}</h3>
    </div>
  );
};

export default ArtistCard;
