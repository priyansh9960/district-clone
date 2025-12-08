import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ACTIVITIES = [
  {
    id: 'paradox-museum',
    title: 'Paradox Museum Mumbai',
    subtitle: 'Game Zones, Paradox Museum',
    meta: 'Daily, Multiple slots',
    location: 'Paradox Museum Mumbai, Mumbai',
    price: '₹590 onwards',
    image: '/events/paradox.png',
  },
  {
    id: 'mystery-rooms',
    title: 'Mystery Rooms | Andheri West',
    subtitle: 'Game Zones, Mystery Rooms',
    meta: 'Daily, Multiple slots',
    location: 'Mystery Rooms, Andheri Mumbai - OFFICIAL Escape Rooms, Mumbai',
    price: '₹800 onwards',
    image: '/events/mystery.png',
  },
  {
    id: 'dave-busters',
    title: "Dave & Buster's | Infiniti Mall - Andheri",
    subtitle: "Game Zones, Dave & Buster's",
    meta: 'Daily, Multiple slots',
    location: "Dave & Buster's Mumbai, Mumbai",
    price: '₹999 onwards',
    image: '/events/palacio.png',
  },
  {
    id: 'game-palacio',
    title: 'The Game Palacio | Kurla',
    subtitle: 'Game Zones, The Game Palacio',
    meta: 'Daily, Multiple slots',
    location: 'The Game Palacio, Mumbai',
    price: '₹235 onwards',
    image: '/events/palacio.png',
  },
];

const ActivityDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const activity = ACTIVITIES.find((a) => a.id === id);

  if (!activity) {
    return (
      <div className="container">
        <div className="movie-detail">
          <h1>Activity not found</h1>
        </div>
      </div>
    );
  }

  const handleBook = () => {
    // Derive a simple numeric price from the "starts from" text, e.g. "₹590 onwards" -> 590
    const numeric = Number((activity.price.match(/\d+/g) || ['0']).join('')) || 0;

    const booking = {
      slug: activity.id,
      movie: {
        title: activity.title,
        subtitle: activity.meta,
        image: activity.image,
        type: 'activity',
      },
      cinema: {
        id: 'activities-centre',
        logo: 'ACT',
        name: activity.location,
        type: 'PREMIUM',
      },
      // For activities we skip seat selection and go straight to payment
      date: null,
      time: null,
      seats: [],
      seatCount: 1,
      amountEstimate: numeric,
      isActivity: true,
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem('currentBooking', JSON.stringify(booking));
    } catch {}
    navigate('/payment');
  };

  return (
    <div className="movie-detail">
      <div className="container">
        <div className="movie-header">
          <div className="movie-poster">
            <img
              src={activity.image}
              alt={activity.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x340/111827/ffffff?text=Activity';
              }}
            />
          </div>
          <div className="movie-info">
            <h1 className="movie-title">{activity.title}</h1>
            <div className="movie-meta">{activity.subtitle}</div>
            <div className="movie-meta">{activity.meta}</div>
            <div className="movie-meta">{activity.location}</div>
            <div className="movie-price">Starts from {activity.price}</div>
            <button className="btn btn-primary" onClick={handleBook}>
              Book Tickets
            </button>
          </div>
        </div>

        <div className="movie-about">
          <h2>About the Event</h2>
          <p>
            Welcome to an immersive experience at {activity.title}. Enjoy games, activities and more at
            this premium venue in Mumbai. This is a demo description; you can replace it with real
            content later.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetailPage;
