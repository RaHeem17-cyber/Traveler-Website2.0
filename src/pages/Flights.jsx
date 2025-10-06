import React, { useContext, useState } from 'react';
import { WishlistContext } from '../context/WishlistContext';

const flights = [
  { from: 'London', to: 'Paris', price: '$120', airline: 'Air France', img: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=600&q=80', duration: '1h 15m' },
  { from: 'New York', to: 'Tokyo', price: '$850', airline: 'Japan Airlines', img: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=600&q=80', duration: '14h 5m' },
  { from: 'Dubai', to: 'Maldives', price: '$420', airline: 'Emirates', img: 'https://images.unsplash.com/photo-1515442261605-cd4ce40f1d89?auto=format&fit=crop&w=600&q=80', duration: '4h 10m' },
  { from: 'Sydney', to: 'Los Angeles', price: '$990', airline: 'Qantas', img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80', duration: '13h 45m' }
];

const Flights = () => {
  const { addToWishlist, wishlist } = useContext(WishlistContext);
  const [showModal, setShowModal] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [form, setForm] = useState({
    airport: '',
    destination: '',
    departDate: '',
    returnDate: '',
    people: 1
  });
  const [submitted, setSubmitted] = useState(false);

  const handleBookFlight = (flight) => {
    setSelectedFlight(flight);
    setForm({
      airport: flight.from,
      destination: flight.to,
      departDate: '',
      returnDate: '',
      people: 1
    });
    setShowModal(true);
    setSubmitted(false);
    // Add to wishlist if not already present
    if (!wishlist.some(item => item.from === flight.from && item.to === flight.to && item.type === 'flight')) {
      addToWishlist({ ...flight, type: 'flight' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setShowModal(false), 1200);
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-primary">Book a Flight</h2>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 g-4">
        {flights.map((flight, idx) => (
          <div className="col" key={idx}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={flight.img} className="card-img-top" alt={flight.airline} style={{height:'180px',objectFit:'cover'}} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{flight.from} <i className="bi bi-arrow-right mx-2"></i> {flight.to}</h5>
                <div className="mb-2 text-muted small">{flight.airline} &bull; {flight.duration}</div>
                <div className="mb-2 fw-bold text-success">{flight.price}</div>
                <button
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => handleBookFlight(flight)}
                >
                  Book Flight
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for booking form */}
      {showModal && (
        <div className="modal fade show" style={{display:'block',background:'rgba(0,0,0,0.4)'}} tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Book Flight: {selectedFlight.from} → {selectedFlight.to}</h5>
                <button type="button" className="btn-close" onClick={()=>setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {submitted ? (
                    <div className="alert alert-success">Booking submitted!</div>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label className="form-label">From (Airport)</label>
                        <input type="text" className="form-control" name="airport" value={form.airport} onChange={handleChange} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">To (Destination)</label>
                        <input type="text" className="form-control" name="destination" value={form.destination} onChange={handleChange} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Departure Date</label>
                        <input type="date" className="form-control" name="departDate" value={form.departDate} onChange={handleChange} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Return Date</label>
                        <input type="date" className="form-control" name="returnDate" value={form.returnDate} onChange={handleChange} />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Number of People</label>
                        <input type="number" className="form-control" name="people" min="1" value={form.people} onChange={handleChange} required />
                      </div>
                    </>
                  )}
                </div>
                <div className="modal-footer">
                  {!submitted && <button type="submit" className="btn btn-primary">Submit Booking</button>}
                  <button type="button" className="btn btn-secondary" onClick={()=>setShowModal(false)}>Close</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Flights;
