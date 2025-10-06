import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';

const stays = [
  { name: 'Santorini Villa', location: 'Santorini, Greece', price: '$320/night', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80', desc: 'Luxury villa with sea view, pool, and breakfast included.' },
  { name: 'Paris Boutique Hotel', location: 'Paris, France', price: '$210/night', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80', desc: 'Chic hotel in the heart of Paris, close to the Eiffel Tower.' },
  { name: 'Tokyo Capsule Stay', location: 'Tokyo, Japan', price: '$45/night', img: 'https://lp-cms-production.imgix.net/2025-07/shutterstock247901467.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop', desc: 'Modern capsule hotel with all amenities and great location.' },
  { name: 'Maldives Overwater Bungalow', location: 'Maldives', price: '$600/night', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGuaAvAMBIS4VZ8bxJebcY098-s5YRbuYRg&s', desc: 'Private overwater bungalow with direct lagoon access.' },
  { name: 'NYC Central Apartment', location: 'New York, USA', price: '$180/night', img: 'https://www.travelguide.net/media/new-york.jpeg', desc: 'Cozy apartment in Manhattan, walk to Times Square.' }
];


const Stays = () => {
  const navigate = useNavigate();
  const { addToWishlist, wishlist } = useContext(WishlistContext);

  const handleBookNow = (stay) => {
    // Only add if not already in wishlist
    if (!wishlist.some(item => item.name === stay.name && item.type === 'stay')) {
      addToWishlist({ ...stay, type: 'stay' });
    }
    navigate('/booking', { state: { type: 'stay', ...stay } });
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-primary">Find Your Stay</h2>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {stays.map((stay, idx) => (
          <div className="col" key={idx}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={stay.img} className="card-img-top" alt={stay.name} style={{height:'220px',objectFit:'cover'}} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{stay.name}</h5>
                <div className="mb-2 text-muted small">{stay.location}</div>
                <div className="mb-2 fw-bold text-success">{stay.price}</div>
                <p className="card-text">{stay.desc}</p>
                <button
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => handleBookNow(stay)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stays;
