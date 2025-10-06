import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const popularCompanies = [
  'Hertz', 'Enterprise', 'Avis', 'Sixt', 'Europcar', 'Budget', 'Alamo', 'National', 'Thrifty', 'Dollar'
];

const popularCities = [
  'New York', 'London', 'Paris', 'Tokyo', 'Dubai', 'Los Angeles', 'Rome', 'Sydney', 'Cape Town', 'Toronto'
];

const popularAirports = [
  'JFK (New York)', 'LHR (London Heathrow)', 'CDG (Paris Charles de Gaulle)', 'HND (Tokyo Haneda)',
  'DXB (Dubai)', 'LAX (Los Angeles)', 'FCO (Rome)', 'SYD (Sydney)', 'CPT (Cape Town)', 'YYZ (Toronto)'
];

const CarBooking = () => {
  const { state } = useLocation();
  const [form, setForm] = useState({
    pickup: '',
    pickupDate: '',
    dropoffDate: '',
    time: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 1500);
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-primary">Car Rentals for Any Kind of Trip</h2>
      {state && (
        <div className="alert alert-info mb-4">
          <strong>Selected Car:</strong> {state.name} ({state.type}) - {state.price}
        </div>
      )}
      <div className="row">
        <div className="col-md-6">
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4">
            <h5 className="mb-3">Book Your Car</h5>
            {submitted && <div className="alert alert-success">Booking submitted!</div>}
            <div className="mb-3">
              <label className="form-label">Pick-up Location</label>
              <input type="text" className="form-control" name="pickup" value={form.pickup} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Pick-up Date</label>
              <input type="date" className="form-control" name="pickupDate" value={form.pickupDate} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Drop-off Date</label>
              <input type="date" className="form-control" name="dropoffDate" value={form.dropoffDate} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Pick-up Time</label>
              <input type="time" className="form-control" name="time" value={form.time} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary w-100">Submit Booking</button>
          </form>
        </div>
        <div className="col-md-6">
          <div className="mb-4">
            <h5>Popular Car Rental Companies</h5>
            <ul className="list-group mb-3">
              {popularCompanies.map(c => <li className="list-group-item" key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="mb-4">
            <h5>Popular Car Rental Destinations</h5>
            <ul className="list-group mb-3">
              {popularCities.map(city => <li className="list-group-item" key={city}>{city}</li>)}
            </ul>
          </div>
          <div>
            <h5>Popular Airports Worldwide</h5>
            <ul className="list-group">
              {popularAirports.map(airport => <li className="list-group-item" key={airport}>{airport}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarBooking;
