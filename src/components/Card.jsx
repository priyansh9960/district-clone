import React from 'react';

const Card = ({ item, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <div className="card-image">
        <img 
          src={item.image || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23e5e7eb"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="14">No Image</text></svg>'} 
          alt={item.title}
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23e5e7eb"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="14">No Image</text></svg>';
          }}
        />
      </div>
      <div className="card-content">
        {item.badge && <div className="card-badge">{item.badge}</div>}
        <h3 className="card-title">{item.title}</h3>
        {item.subtitle && <p className="card-subtitle">{item.subtitle}</p>}
        {item.date && <p className="card-subtitle">{item.date}</p>}
        {item.price && <p className="card-price">{item.price}</p>}
        {item.location && <p className="card-subtitle">{item.location}</p>}
      </div>
    </div>
  );
};

export default Card;
