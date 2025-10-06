
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Places from './pages/Places';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Booking from './pages/Booking';
import PlaceDetails from './pages/PlaceDetails';

import Stays from './pages/Stays';
import Flights from './pages/Flights';
import CarRental from './pages/CarRental';
import Attractions from './pages/Attractions';
import AirportTaxis from './pages/AirportTaxis';
import CarBooking from './pages/CarBooking';

import SignupModal from './components/SignupModal';
import CookieBanner from './components/CookieBanner';

import { WishlistProvider } from './context/WishlistContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('traveler_user');
    return u ? JSON.parse(u) : null;
  });
  const [showSignup, setShowSignup] = useState(false);
  const [showCookie, setShowCookie] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState(() => {
    return localStorage.getItem('traveler_cookie_accepted') === 'true';
  });

  React.useEffect(() => {
    // Show signup and cookie after 30s delay if not already accepted/signed up
    if (!user && !cookieAccepted) {
      const t = setTimeout(() => {
        setShowSignup(true);
        setShowCookie(true);
      }, 30000); // 30 seconds
      return () => clearTimeout(t);
    }
  }, [user, cookieAccepted]);

  const handleSignup = (form) => {
    setUser({ name: form.name, email: form.email });
    localStorage.setItem('traveler_user', JSON.stringify({ name: form.name, email: form.email }));
    setShowSignup(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('traveler_user');
    setShowSignup(false);
    setShowCookie(true);
    setCookieAccepted(false);
    localStorage.removeItem('traveler_cookie_accepted');
  };

  const handleAcceptCookie = () => {
    setCookieAccepted(true);
    setShowCookie(false);
    localStorage.setItem('traveler_cookie_accepted', 'true');
    if (!user) setShowSignup(true);
  };

  // Allow browsing, but after delay, require signup and cookies to continue
  const allowAccess = cookieAccepted;

  return (
    <WishlistProvider>
      <Router>
        <SignupModal show={showSignup && !user} onClose={() => {}} onSignup={handleSignup} />
        <CookieBanner show={showCookie && !cookieAccepted} onAccept={handleAcceptCookie} />
        {allowAccess && (
          <>
            <div className="d-flex flex-column min-vh-100 bg-light">
              <Navbar user={user} onLogout={handleLogout} />
              <main className="flex-fill d-flex flex-column">
                <div className="container flex-fill py-4 d-flex flex-column">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/places" element={<Places />} />
                    <Route path="/places/:name" element={<PlaceDetails />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/booking" element={<Booking />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/stays" element={<Stays />} />
                    <Route path="/flights" element={<Flights />} />
                    <Route path="/car-rental" element={<CarRental />} />
                    <Route path="/car-booking" element={<CarBooking />} />
                    <Route path="/attractions" element={<Attractions />} />
                    <Route path="/airport-taxis" element={<AirportTaxis />} />
                  </Routes>
                </div>
              </main>
            </div>
            <Footer />
          </>
        )}
      </Router>
    </WishlistProvider>
  );
}

export default App;
