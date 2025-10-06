import React, { useContext } from 'react';
import { WishlistContext } from '../context/WishlistContext';
import { useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="mb-4 fw-bold text-primary">Your Wishlist</h2>
      {wishlist.length === 0 ? (
        <div className="alert alert-info">Your wishlist is empty. Add places to your wishlist to see them here!</div>
      ) : (
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
          {wishlist.map((place, idx) => (
            <div className="col" key={place.name + idx}>
              <div className="card h-100 border-0 shadow-sm">
                <img src={place.img} className="card-img-top" alt={place.name} style={{height: '220px', objectFit: 'cover'}} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{place.name}</h5>
                  <p className="card-text flex-fill">{place.desc}</p>
                  <div className="d-flex gap-2 mt-2">
                    <button className="btn btn-primary flex-fill" onClick={() => navigate('/booking', { state: { place } })}>
                      Book Now
                    </button>
                    <button className="btn btn-outline-danger flex-fill" onClick={() => removeFromWishlist(place.name)}>
                      Remove from Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
