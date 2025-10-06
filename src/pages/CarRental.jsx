import React from 'react';
import { useNavigate } from 'react-router-dom';

const cars = [
  { name: 'Toyota Corolla', type: 'Sedan', price: '$35/day', img: 'https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=600&q=80', desc: 'Reliable sedan, perfect for city and highway driving.' },
  { name: 'Jeep Wrangler', type: 'SUV', price: '$60/day', img: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80', desc: 'Rugged SUV for off-road adventures and family trips.' },
  { name: 'BMW 5 Series', type: 'Luxury', price: '$120/day', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80', desc: 'Luxury sedan with premium features and comfort.' },
  { name: 'Volkswagen Golf', type: 'Hatchback', price: '$40/day', img: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3fd9?auto=format&fit=crop&w=600&q=80', desc: 'Compact hatchback, easy to park and fuel efficient.' }
];

const CarRental = () => {
  const navigate = useNavigate();
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-primary">Car Rental</h2>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 g-4">
        {cars.map((car, idx) => (
          <div className="col" key={idx}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={car.img} className="card-img-top" alt={car.name} style={{height:'180px',objectFit:'cover'}} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{car.name}</h5>
                <div className="mb-2 text-muted small">{car.type}</div>
                <div className="mb-2 fw-bold text-success">{car.price}</div>
                <p className="card-text">{car.desc}</p>
                <button
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => navigate('/car-booking', { state: { ...car } })}
                >
                  Rent Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarRental;
