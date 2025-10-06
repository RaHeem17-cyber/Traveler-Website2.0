import React from 'react';
// Animated counters
function AnimatedCounter({ end, label }) {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = end / (duration / 20);
    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);
    return () => clearInterval(interval);
  }, [end]);
  return (
    <div className="text-center">
      <span className="display-5 fw-bold text-primary">{count}</span>
      <div className="fw-bold text-muted">{label}</div>
    </div>
  );
}

// Helper component for country destinations
const countryData = {
  Greece: [
    {
      name: 'Santorini',
      img: 'https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/santorini-jtr/soc2-pyrgos-village-and-fira-town-with-wine-tasting/stock-photo-fira-town-volcano-sea-santorini_149799614.jpg?w=1024',
      desc: 'Famous for sunsets, blue domes, and volcanic beaches.'
    },
    {
      name: 'Athens',
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      desc: 'The cradle of Western civilization and the Acropolis.'
    },
    {
      name: 'Mykonos',
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      desc: 'Vibrant nightlife and beautiful beaches.'
    }
  ],
  France: [
    {
      name: 'Paris',
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      desc: 'The city of lights, romance, and world-class cuisine.'
    },
    {
      name: 'Nice',
      img: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3fd9?auto=format&fit=crop&w=600&q=80',
      desc: 'Stunning beaches and the French Riviera.'
    },
    {
      name: 'Lyon',
      img: 'https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=600&q=80',
      desc: 'Gastronomic capital with rich history.'
    }
  ],
  Japan: [
    {
      name: 'Tokyo',
      img: 'https://lp-cms-production.imgix.net/2025-07/shutterstock247901467.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop',
      desc: 'A vibrant blend of tradition and technology.'
    },
    {
      name: 'Kyoto',
      img: 'https://images.unsplash.com/photo-1515442261605-cd4ce40f1d89?auto=format&fit=crop&w=600&q=80',
      desc: 'Historic temples, gardens, and geisha culture.'
    },
    {
      name: 'Osaka',
      img: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=600&q=80',
      desc: 'Famous for street food and nightlife.'
    }
  ],
  USA: [
    {
      name: 'New York',
      img: 'https://www.travelguide.net/media/new-york.jpeg',
      desc: 'The city that never sleeps.'
    },
    {
      name: 'Los Angeles',
      img: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/475000/475457-Los-Angeles.jpg',
      desc: 'Hollywood, beaches, and endless sunshine.'
    },
    {
      name: 'Miami',
      img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      desc: 'Vibrant nightlife and beautiful beaches.'
    }
  ]
};

function CountryDestinations() {
  const [country, setCountry] = React.useState('Greece');
  const destinations = countryData[country] || [];
  return (
    <div>
      <div className="d-flex justify-content-center mb-4">
        <select className="form-select w-auto fw-bold" value={country} onChange={e => setCountry(e.target.value)}>
          {Object.keys(countryData).map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {destinations.map((dest, idx) => (
          <div className="col" key={idx}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={dest.img} className="card-img-top img-zoom" alt={dest.name} style={{height:'220px',objectFit:'cover'}} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{dest.name}</h5>
                <p className="card-text">{dest.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Dummy data for activities
const activities = [
  { name: 'City Tour', img: 'https://www.francetourisme.fr/images/visite_guidee_de_paris/paris_city_tour_2h_tootbus.jpg' },
  { name: 'Scuba Diving', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlwm-IrIankjptB-Mpgb4LakRVD_HJpxoe2Q&s' },
  { name: 'Mountain Hiking', img: 'https://cdnp.flypgs.com/files/Ekstrem_Sporlar/dagcilik-nedir.jpg' },
  { name: 'Food Tasting', img: 'https://media.istockphoto.com/id/1454852521/photo/woman-eating-a-healthy-vegetarian-meal.jpg?s=612x612&w=0&k=20&c=EHrfhSQM7rqJ5Y9f1kVW-kvsj2XlcaZ94o1Uv1UAUBg=' },
  { name: 'Safari Adventure', img: 'https://www.mtsobek.com/nitropack_static/aBwthfDLsZqGYpagCyAFteriaJiDCBzD/assets/images/optimized/rev-d11950d/mtsobek.imgix.net/2022/07/7e62bd3f1ad0522b03ea3e7a5798b10c.MTSobek-WildlifeSafari-105.jpg' },
  { name: 'Skiing', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ53fIHEuyOjFCwG5EMyl3IxEkYf54iJA1Kgg&s' },
  { name: 'Beach Volleyball', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlR9zVxZMTZwSviJA5IaHXTI6QtlK0pn2uew&s' },
  { name: 'Museum Tour', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQevGUizLGreouAzz0LrTRwQ7_oQfrM2ivj8w&s' },
  { name: 'Wine Tasting', img: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,h_1000,q_75,w_1000/v1/clients/napavalley/7e15c256_1662_4f52_9a2f_824359a74091_a25d5f41-d958-40a5-8b40-11e88f0e8578.jpg' },
  { name: 'Hot Air Balloon', img: 'https://www.midlandsairfestival.com/uploads/9/3/4/5/9345728/9u1a4873d_orig.jpg' },
];

// Dummy weather widget
function WeatherWidget() {
  return (
    <div className="card border-0 shadow-sm p-3 mb-4" style={{maxWidth:'260px'}}>
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-cloud-sun display-6 text-primary"></i>
        <div>
          <div className="fw-bold">Santorini</div>
          <div className="text-muted">28°C, Sunny</div>
        </div>
      </div>
    </div>
  );
}

// Dummy currency converter
function CurrencyConverter() {
  const [amount, setAmount] = React.useState('');
  const [result, setResult] = React.useState(null);
  const handleConvert = (e) => {
    e.preventDefault();
    setResult((parseFloat(amount) * 1.1).toFixed(2)); // Dummy rate
  };
  return (
    <form className="d-flex flex-column align-items-center gap-2 mb-4" style={{maxWidth:'260px'}} onSubmit={handleConvert}>
      <div className="fw-bold">Currency Converter</div>
      <input type="number" className="form-control" placeholder="USD" value={amount} onChange={e => setAmount(e.target.value)} style={{maxWidth:'120px'}} />
      <button className="btn btn-sm btn-primary" type="submit">Convert to EUR</button>
      {result && <div className="text-success">EUR {result}</div>}
    </form>
  );
}

// Dummy data for reviews
const topReviews = [
  { name: 'Alex P.', img: 'https://randomuser.me/api/portraits/men/45.jpg', quote: 'Unforgettable experience! The booking was smooth and the support was top-notch.' },
  { name: 'Maria L.', img: 'https://randomuser.me/api/portraits/women/65.jpg', quote: 'Loved the virtual tours and the easy payment process. Highly recommended!' },
  { name: 'Sam T.', img: 'https://randomuser.me/api/portraits/men/22.jpg', quote: 'The deals and offers are unbeatable. Will book again!' },
];

// Dummy recently viewed
const recentlyViewed = [
  { name: 'Santorini', img: 'https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/santorini-jtr/soc2-pyrgos-village-and-fira-town-with-wine-tasting/stock-photo-fira-town-volcano-sea-santorini_149799614.jpg?w=1024' },
  { name: 'Tokyo', img: 'https://lp-cms-production.imgix.net/2025-07/shutterstock247901467.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop' },
];

const Home = () => (
  <>
    {/* Animated Counters Section */}
    <section className="container py-5">
      <div className="row g-4 justify-content-center">
        <div className="col-6 col-md-3"><AnimatedCounter end={12000} label="Happy Travelers" /></div>
        <div className="col-6 col-md-3"><AnimatedCounter end={120} label="Destinations" /></div>
        <div className="col-6 col-md-3"><AnimatedCounter end={10} label="Years in Business" /></div>
      </div>
    </section>

    {/* Why Book With Us Section */}
    <section className="container mb-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Why Book With Us?</h2>
      <div className="row g-4 justify-content-center">
        <div className="col-12 col-md-4 text-center">
          <i className="bi bi-shield-check display-4 text-success mb-2"></i>
          <div className="fw-bold">Secure Payment</div>
          <div className="text-muted">Your transactions are protected with SSL encryption.</div>
        </div>
        <div className="col-12 col-md-4 text-center">
          <i className="bi bi-headset display-4 text-primary mb-2"></i>
          <div className="fw-bold">24/7 Support</div>
          <div className="text-muted">Our team is available anytime for your travel needs.</div>
        </div>
        <div className="col-12 col-md-4 text-center">
          <i className="bi bi-star-fill display-4 text-warning mb-2"></i>
          <div className="fw-bold">Top Rated</div>
          <div className="text-muted">Thousands of 5-star reviews from happy travelers.</div>
        </div>
      </div>
    </section>
    {/* Top Services Navigation */}
    <nav className="container py-3 mb-4">
      <div className="d-flex flex-wrap justify-content-center gap-4">
        <a href="/stays" className="text-decoration-none text-dark text-center service-nav-link">
          <div className="bg-light rounded-circle shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" style={{width:'56px',height:'56px'}}>
            <i className="bi bi-house-door-fill fs-3 text-primary"></i>
          </div>
          <div className="fw-bold small">Stays</div>
        </a>
        <a href="/flights" className="text-decoration-none text-dark text-center service-nav-link">
          <div className="bg-light rounded-circle shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" style={{width:'56px',height:'56px'}}>
            <i className="bi bi-airplane-fill fs-3 text-primary"></i>
          </div>
          <div className="fw-bold small">Flights</div>
        </a>
        <a href="/car-rental" className="text-decoration-none text-dark text-center service-nav-link">
          <div className="bg-light rounded-circle shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" style={{width:'56px',height:'56px'}}>
            <i className="bi bi-car-front-fill fs-3 text-primary"></i>
          </div>
          <div className="fw-bold small">Car Rental</div>
        </a>
        <a href="/attractions" className="text-decoration-none text-dark text-center service-nav-link">
          <div className="bg-light rounded-circle shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" style={{width:'56px',height:'56px'}}>
            <i className="bi bi-stars fs-3 text-primary"></i>
          </div>
          <div className="fw-bold small">Attractions</div>
        </a>
        <a href="/airport-taxis" className="text-decoration-none text-dark text-center service-nav-link">
          <div className="bg-light rounded-circle shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" style={{width:'56px',height:'56px'}}>
            <i className="bi bi-taxi-front-fill fs-3 text-primary"></i>
          </div>
          <div className="fw-bold small">Airport Taxis</div>
        </a>
      </div>
    </nav>
    {/* Hero Section */}
    <section className="position-relative overflow-hidden bg-primary text-white py-5 mb-5" style={{minHeight: '60vh', background: 'linear-gradient(120deg, #0ea5e9 60%, #38bdf8 100%)'}}>
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-12 col-md-6 mb-4 mb-md-0 text-center text-md-start">
            <h1 className="display-4 fw-bold mb-3">Find Your Next <span className="text-warning">Adventure</span></h1>
            <p className="lead mb-4">Vibrant imagery, virtual tours, and easy booking for your dream destinations worldwide.</p>
            <a href="/places" className="btn btn-lg btn-warning fw-bold shadow">Explore Destinations</a>
          </div>
          <div className="col-12 col-md-6 text-center">
            <img src="https://static.euronews.com/articles/stories/07/44/62/02/1536x864_cmsv2_59752239-5e97-570c-8d3d-33696ef203f8-7446202.jpg" alt="Santorini" className="rounded-4 shadow-lg img-fluid" style={{maxWidth: '400px', objectFit: 'cover'}} />
          </div>
        </div>
      </div>
      {/* Search Bar */}
      <div className="container" style={{marginTop: '-2.5rem', maxWidth: '600px'}}>
        <form className="input-group shadow rounded-3 overflow-hidden">
          <input type="text" className="form-control form-control-lg" placeholder="Search destinations, tours, or experiences..." aria-label="Search" />
          <button className="btn btn-lg btn-warning px-4" type="submit"><i className="bi bi-search"></i></button>
        </form>
      </div>
    </section>

    {/* Highlights Section */}
    <section className="container mb-5 pt-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Why Choose Traveler's Destination?</h2>
      <div className="row g-4">
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <i className="bi bi-camera2 display-4 text-warning mb-3"></i>
            <h5 className="fw-bold mb-2">Stunning Photography</h5>
            <p>High-quality images and videos to inspire your next journey.</p>
          </div>
        </div>
  <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <i className="bi bi-bag-check display-4 text-warning mb-3"></i>
            <h5 className="fw-bold mb-2">Easy Booking</h5>
            <p>Book your dream destination with secure payment and full support.</p>
          </div>
        </div>
  <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <i className="bi bi-play-circle display-4 text-warning mb-3"></i>
            <h5 className="fw-bold mb-2">Virtual Tours</h5>
            <p>Experience places virtually before you travel with immersive tours.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Popular Activities */}
    <section className="container mb-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Popular Activities</h2>
      <div className="d-flex overflow-auto gap-4 pb-2" style={{scrollSnapType:'x mandatory'}}>
        {activities.map((act, idx) => (
          <div key={idx} className="card border-0 shadow-sm" style={{minWidth:'180px',scrollSnapAlign:'start'}}>
            <img src={act.img} alt={act.name} className="card-img-top" style={{height:'120px',objectFit:'cover'}} />
            <div className="card-body text-center">
              <div className="fw-bold">{act.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Explore Popular Destinations by Country */}
    <section className="container mb-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Explore Popular Destinations by Country</h2>
      <CountryDestinations />
    </section>

    {/* Recently Viewed Section */}
    <section className="container mb-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Recently Viewed</h2>
      <div className="d-flex gap-4 justify-content-center flex-wrap">
        {recentlyViewed.map((item, idx) => (
          <div key={idx} className="card border-0 shadow-sm" style={{width:'160px'}}>
            <img src={item.img} alt={item.name} className="card-img-top" style={{height:'90px',objectFit:'cover'}} />
            <div className="card-body text-center">
              <div className="fw-bold">{item.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Top Reviews Section */}
    <section className="container mb-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Top Reviews</h2>
      <div className="row g-4 justify-content-center">
        {topReviews.map((review, idx) => (
          <div key={idx} className="col-12 col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 text-center">
              <img src={review.img} alt={review.name} className="rounded-circle mx-auto mb-3" style={{width:'56px',height:'56px',objectFit:'cover'}} />
              <h6 className="fw-bold mb-1">{review.name}</h6>
              <p className="mb-0">“{review.quote}”</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Mobile App Promo Banner */}
    <section className="container mb-5">
      <div className="alert alert-info d-flex align-items-center justify-content-between">
        <div>
          <i className="bi bi-phone display-6 text-primary me-3"></i>
          <span className="fw-bold">Get our Mobile App for exclusive deals!</span>
        </div>
        <a href="#" className="btn btn-primary btn-sm" aria-label="Download Mobile App">Download</a>
      </div>
    </section>

    {/* Partners */}
    <section className="container py-5">
      <h2 className="fw-bold text-center mb-4 text-primary">Our Trusted Partners</h2>
      <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2d/Airbnb_Logo_Bélo.svg" alt="Airbnb" style={{height: '40px'}} />
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6e/Booking.com_logo.svg" alt="Booking.com" style={{height: '32px'}} />
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2b/Expedia_Logo.svg" alt="Expedia" style={{height: '32px'}} />
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Tripadvisor_Logo.svg" alt="Tripadvisor" style={{height: '32px'}} />
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Emirates_logo.svg" alt="Emirates" style={{height: '32px'}} />
        <a href="https://facebook.com" className="btn btn-outline-primary btn-sm" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
        <a href="https://twitter.com" className="btn btn-outline-primary btn-sm" aria-label="Twitter"><i className="bi bi-twitter"></i></a>
        <a href="https://instagram.com" className="btn btn-outline-primary btn-sm" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
        <a href="https://wa.me/" className="btn btn-outline-success btn-sm" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a>
      </div>
    </section>

    {/* Newsletter Signup */}
    <section className="bg-primary text-white py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Ready to start your journey?</h2>
        <a href="/places" className="btn btn-lg btn-warning px-5 fw-bold shadow mb-4">Book Now</a>
    <div className="mx-auto" style={{maxWidth: '420px'}}>
          <form className="input-group shadow rounded-3 overflow-hidden">
            <input type="email" className="form-control form-control-lg" placeholder="Enter your email for travel deals..." aria-label="Email" />
            <button className="btn btn-lg btn-warning px-4" type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  </>
);

export default Home;
