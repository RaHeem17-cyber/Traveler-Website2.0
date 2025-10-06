import React from 'react';

const Footer = () => (
  <footer className="bg-primary text-white mt-auto pt-5 pb-3 shadow-lg border-top">
    <div className="container">
      <div className="row gy-4 align-items-start">
        <div className="col-md-4 mb-3 mb-md-0">
          <div className="d-flex align-items-center gap-2 mb-2">
            <i className="bi bi-globe2 fs-3"></i>
            <span className="fw-bold fs-5">Traveler's Destination</span>
          </div>
          <p className="small mb-2">Your trusted partner for unforgettable journeys, curated stays, and seamless bookings worldwide.</p>
          <div className="d-flex gap-3 mb-2">
            <a href="#" className="text-white"><i className="bi bi-facebook fs-5"></i></a>
            <a href="#" className="text-white"><i className="bi bi-instagram fs-5"></i></a>
            <a href="#" className="text-white"><i className="bi bi-twitter-x fs-5"></i></a>
            <a href="#" className="text-white"><i className="bi bi-youtube fs-5"></i></a>
          </div>
          <div className="small">&copy; {new Date().getFullYear()} Traveler's Destination. All rights reserved.</div>
        </div>
        <div className="col-md-3 mb-3 mb-md-0">
          <h6 className="fw-bold mb-3">Quick Links</h6>
          <ul className="list-unstyled">
            <li><a href="/" className="text-white text-decoration-underline">Home</a></li>
            <li><a href="/places" className="text-white text-decoration-underline">Places</a></li>
            <li><a href="/wishlist" className="text-white text-decoration-underline">Wishlist</a></li>
            <li><a href="/profile" className="text-white text-decoration-underline">Profile</a></li>
            <li><a href="/admin" className="text-white text-decoration-underline">Admin</a></li>
            <li><a href="/stays" className="text-white text-decoration-underline">Stays</a></li>
            <li><a href="/flights" className="text-white text-decoration-underline">Flights</a></li>
            <li><a href="/car-rental" className="text-white text-decoration-underline">Car Rental</a></li>
            <li><a href="/attractions" className="text-white text-decoration-underline">Attractions</a></li>
          </ul>
        </div>
        <div className="col-md-3 mb-3 mb-md-0">
          <h6 className="fw-bold mb-3">Contact Us</h6>
          <ul className="list-unstyled small mb-2">
            <li><i className="bi bi-envelope me-2"></i> support@travelersdestination.com</li>
            <li><i className="bi bi-telephone me-2"></i> +1 800 123 4567</li>
            <li><i className="bi bi-geo-alt me-2"></i> 123 Main St, New York, NY</li>
          </ul>
          <div className="small">Mon-Fri: 9am - 6pm</div>
        </div>
        <div className="col-md-2">
          <h6 className="fw-bold mb-3">Newsletter</h6>
          <form className="d-flex flex-column gap-2">
            <input type="email" className="form-control form-control-sm" placeholder="Your email" />
            <button className="btn btn-warning btn-sm fw-bold" type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
