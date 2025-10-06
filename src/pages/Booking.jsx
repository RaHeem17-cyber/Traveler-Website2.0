import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const place = location.state?.place;
  const [confirmed, setConfirmed] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', date: '', travelers: 1 });

  if (!place) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">No place selected for booking. <button className="btn btn-link p-0" onClick={() => navigate('/wishlist')}>Go back to Wishlist</button></div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
    setTimeout(() => navigate('/'), 2500);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow border-0 overflow-hidden">
            <div style={{position:'relative'}}>
              <img src={place.img} alt={place.name} className="card-img-top" style={{height: '260px', objectFit: 'cover', filter: 'brightness(0.85)'}} />
              <span className="badge bg-primary position-absolute top-0 end-0 m-3 px-3 py-2 fs-6 shadow">{place.name}</span>
            </div>
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3 gap-2">
                <i className="bi bi-geo-alt-fill text-danger fs-4"></i>
                <span className="fw-bold fs-5">{place.name}</span>
              </div>
              <p className="mb-3 text-muted">{place.details || place.desc}</p>
              <div className="mb-4 p-3 rounded bg-light border d-flex align-items-center gap-3">
                <i className="bi bi-calendar-event fs-4 text-primary"></i>
                <span>Flexible dates, instant confirmation, and 24/7 support!</span>
              </div>
              {confirmed ? (
                <div className="alert alert-success text-center">
                  <i className="bi bi-check-circle-fill fs-2 mb-2 text-success"></i>
                  <div className="fw-bold mb-1">Booking Confirmed!</div>
                  <div>Thank you, {form.name || 'Traveler'}!<br />A confirmation email will be sent to <b>{form.email}</b>.<br />Redirecting to home...</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} autoComplete="off">
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-person-fill"></i></span>
                      <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-envelope-fill"></i></span>
                      <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Travel Date</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-calendar-date"></i></span>
                      <input type="date" className="form-control" name="date" value={form.date} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Number of Travelers</label>
                    <div className="input-group">
                      <span className="input-group-text"><i className="bi bi-people-fill"></i></span>
                      <input type="number" className="form-control" name="travelers" min="1" value={form.travelers} onChange={handleChange} required />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary w-100 fw-bold py-2 fs-5">
                    <i className="bi bi-calendar2-check me-2"></i>Confirm Booking
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
