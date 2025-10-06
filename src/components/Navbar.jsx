import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-globe2 me-2"></i>Traveler's Destination
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/places">Places</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/wishlist">Wishlist</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/profile">About Us</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin">Admin</NavLink>
            </li>
          </ul>
          <div className="d-flex ms-auto align-items-center gap-2">
            {/* Register button always visible */}
            <button className="btn btn-warning btn-sm fw-bold" style={{minWidth:'90px'}}>Register</button>
            {user && (
              <>
                <span className="text-white fw-bold me-2"><i className="bi bi-person-circle me-1"></i>{user.name}</span>
                <button className="btn btn-outline-light btn-sm fw-bold" onClick={onLogout}><i className="bi bi-box-arrow-right me-1"></i>Logout</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
