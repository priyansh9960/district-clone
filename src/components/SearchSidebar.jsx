import React, { useMemo, useState, useEffect } from 'react';
import { initialData } from '../data/mockData';

const categories = ['All','Dining','Events','Movies','Activities'];

const SearchSidebar = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

  useEffect(() => {
    try { document.body.classList.add('modal-open'); } catch {}
    return () => { try { document.body.classList.remove('modal-open'); } catch {} };
  }, []);

  const pool = useMemo(() => {
    const movies = [
      ...initialData.hitsFromPreviousWeeks,
      ...initialData.topMarathiMovies,
      ...initialData.premieringThisWeek,
      ...initialData.threeDMovies,
    ];
    const events = [
      ...initialData.musicEvents,
      ...initialData.nightlife,
    ];
    const artists = initialData.artists || [];
    const mapType = (item) => ({
      ...item,
      type: item.type || (item.price ? 'event' : 'movie'),
    });
    return [...movies.map(mapType), ...events.map(mapType), ...artists.map(a => ({...a, type:'artist'}))];
  }, []);

  const filtered = useMemo(() => {
    let items = pool;
    if (active === 'Movies') items = items.filter(i => i.type === 'movie');
    else if (active === 'Events') items = items.filter(i => i.type === 'event');
    else if (active === 'Activities') items = items.filter(i => i.type === 'event');
    else if (active === 'Dining') items = [];
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(i => String(i.title || i.name).toLowerCase().includes(q));
    }
    return items.slice(0, 20);
  }, [pool, active, query]);

  return (
    <div className="search-sidebar-overlay" onClick={onClose}>
      <div className="search-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="search-sidebar-header">
          <input
            className="global-search-input"
            placeholder="Search for 'Nuremberg'"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="search-sidebar-chips">
          {categories.map((c) => (
            <button
              key={c}
              className={`search-chip ${active === c ? 'active' : ''}`}
              onClick={() => setActive(c)}
            >{c}</button>
          ))}
        </div>
        <div className="search-list-title">Trending in Mumbai</div>
        <div className="search-list">
          {filtered.map((item, idx) => (
            <div key={idx} className="search-row">
              <img className="search-thumb" src={item.image || item.img} alt={item.title || item.name}
                   onError={(e) => { e.target.src = 'https://via.placeholder.com/60x60?text=.'; }} />
              <div className="search-meta">
                <div className="search-title">{item.title || item.name}</div>
                <div className="search-sub">{(item.type || '').replace(/^./, s=>s.toUpperCase())}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSidebar;
