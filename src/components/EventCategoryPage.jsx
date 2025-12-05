import React from 'react';
import { useParams } from 'react-router-dom';

const EventCategoryPage = () => {
  const { slug } = useParams();
  const name = (slug || '').replace(/-/g, ' ').replace(/^./, s => s.toUpperCase());

  return (
    <div className="container">
      <div className="event-empty-page">
        <div className="event-empty-illustration" aria-hidden="true">
          <svg width="180" height="140" viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="80" width="140" height="20" rx="10" fill="#e5d7fb"/>
            <rect x="40" y="60" width="100" height="20" rx="10" fill="#cdb6ff"/>
            <circle cx="90" cy="40" r="18" fill="#a388f3"/>
            <rect x="88" y="22" width="4" height="16" fill="#ffffff"/>
          </svg>
        </div>
        <div className="event-empty-title">No {name} Events Found In Mumbai</div>
        <div className="event-empty-sub">Try exploring nearby cities</div>
      </div>
    </div>
  );
};

export default EventCategoryPage;
