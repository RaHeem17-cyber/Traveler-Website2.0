import React from 'react';

const taxis = [
  { name: 'Santorini Airport Taxi', location: 'Santorini, Greece', price: '$35', img: 'https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=600&q=80', desc: 'Private transfer from Santorini airport to your hotel.' },
  { name: 'Paris CDG Shuttle', location: 'Paris, France', price: '$50', img: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80', desc: 'Shared shuttle from Charles de Gaulle airport to city center.' },
  { name: 'Tokyo Narita Taxi', location: 'Tokyo, Japan', price: '$90', img: 'https://lp-cms-production.imgix.net/2025-07/shutterstock247901467.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop', desc: 'Comfortable taxi from Narita airport to your accommodation.' },
  { name: 'NYC Airport Limo', location: 'New York, USA', price: '$120', img: 'https://www.travelguide.net/media/new-york.jpeg', desc: 'Luxury limo service from JFK or LaGuardia to Manhattan.' }
];

const AirportTaxis = () => (
  <div className="container py-5">
    <h2 className="fw-bold mb-4 text-primary">Airport Taxis & Transfers</h2>
    <div className="row row-cols-1 row-cols-md-2 g-4">
      {taxis.map((taxi, idx) => (
        <div className="col" key={idx}>
          <div className="card h-100 border-0 shadow-sm">
            <img src={taxi.img} className="card-img-top" alt={taxi.name} style={{height:'180px',objectFit:'cover'}} />
            <div className="card-body">
              <h5 className="card-title fw-bold">{taxi.name}</h5>
              <div className="mb-2 text-muted small">{taxi.location}</div>
              <div className="mb-2 fw-bold text-success">{taxi.price}</div>
              <p className="card-text">{taxi.desc}</p>
              <button className="btn btn-primary btn-sm w-100">Book Transfer</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AirportTaxis;
