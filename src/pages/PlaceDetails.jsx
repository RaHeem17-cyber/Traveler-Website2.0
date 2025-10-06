import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Demo reviews data
const REVIEWS = [
  {
    name: 'Jane Doe',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    comment: 'Absolutely stunning! The views were breathtaking and the food was amazing. Highly recommend visiting!'
  },
  {
    name: 'John Smith',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4,
    comment: 'A wonderful experience overall. The culture and history are so rich. Would love to come back.'
  },
  {
    name: 'Emily Chen',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    comment: 'One of the best trips of my life! The scenery is out of this world.'
  }
];

const getRatingStars = (rating) => (
  <span className="d-flex align-items-center" style={{gap: '0.1rem'}}>
    {Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`bi ${i < rating ? 'bi-star-fill' : 'bi-star'}`} style={{fontSize: '1.2rem', color: i < rating ? '#ffd700' : '#e0e0e0'}}></i>
    ))}
  </span>
);

const PlaceDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const place = location.state?.place;

  if (!place) {
    return (
      <div className="container py-5 text-center">
        <h3>Place not found</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button className="btn btn-outline-secondary mb-4" onClick={() => navigate(-1)}>&laquo; Back to Places</button>
      <div className="row g-4 align-items-center mb-5">
        <div className="col-md-6">
          <img src={place.img} alt={place.name} className="img-fluid rounded-3 shadow w-100" style={{objectFit: 'cover', maxHeight: '400px'}} />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold text-primary mb-2">{place.name}</h2>
          <div className="mb-3 d-flex align-items-center gap-2">
            <span className="d-flex align-items-center px-3 py-1 fw-bold shadow-sm" style={{background: 'linear-gradient(90deg, #fbbf24 60%, #f59e42 100%)', color: '#222', borderRadius: '1.5rem', fontSize: '1.1rem', boxShadow: '0 2px 8px rgba(251,191,36,0.15)'}}>
              <i className="bi bi-star-fill me-1" style={{color: '#fff700', fontSize: '1.3rem', textShadow: '0 1px 4px #fbbf24'}}></i>
              {place.rating ? place.rating.toFixed(1) : '4.8'}
            </span>
            <span className="text-muted small">/ 5.0</span>
            {getRatingStars(Math.round(place.rating || 5))}
          </div>
          <p className="mb-3 fs-5">{place.details || place.desc}</p>
          <button className="btn btn-primary px-4 py-2 fw-bold mt-2" onClick={() => navigate('/booking', { state: { place } })}>
            <i className="bi bi-calendar2-check me-2"></i>Book Now
          </button>
        </div>
      </div>
      <div className="mb-5">
        <h4 className="fw-bold mb-3">Traveler Reviews</h4>
        <div className="row g-4">
          {REVIEWS.map((review, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-2">
                    <img src={review.avatar} alt={review.name} className="rounded-circle me-2" style={{width: '40px', height: '40px', objectFit: 'cover'}} />
                    <div>
                      <div className="fw-bold">{review.name}</div>
                      {getRatingStars(review.rating)}
                    </div>
                  </div>
                  <p className="mb-0">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaceDetails;
