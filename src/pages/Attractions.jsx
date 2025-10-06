import React from 'react';

const attractions = [
  { name: 'Eiffel Tower', location: 'Paris, France', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80', desc: 'Iconic Parisian landmark with panoramic city views.' },
  { name: 'Machu Picchu', location: 'Peru', img: 'https://cdn.mos.cms.futurecdn.net/WFJBpzs4J5x3uvbeKdnm3i-1200-80.jpg', desc: 'Ancient Incan city set high in the Andes mountains.' },
  { name: 'Sydney Opera House', location: 'Sydney, Australia', img: 'https://www.flightgift.com/media/wp/FG/2024/07/Skincare-30th-birthday-gifts-for-her-3.webp', desc: 'World-famous performing arts center and architectural marvel.' },
  { name: 'Banff National Park', location: 'Canada', img: 'https://www.banff-springs-hotel.com/content/uploads/2022/11/Peyto-Lake-Banff-National-Park.jpeg', desc: 'Stunning national park with turquoise lakes and mountain scenery.' }
];

const Attractions = () => (
  <div className="container py-5">
    <h2 className="fw-bold mb-4 text-primary">Top Attractions</h2>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 g-4">
      {attractions.map((attr, idx) => (
        <div className="col" key={idx}>
          <div className="card h-100 border-0 shadow-sm">
            <img src={attr.img} className="card-img-top" alt={attr.name} style={{height:'180px',objectFit:'cover'}} />
            <div className="card-body">
              <h5 className="card-title fw-bold">{attr.name}</h5>
              <div className="mb-2 text-muted small">{attr.location}</div>
              <p className="card-text">{attr.desc}</p>
              <button className="btn btn-primary btn-sm w-100">View Details</button>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Explore More Destinations Section */}
    <section className="mt-5 text-center">
      <h3 className="fw-bold mb-3 text-primary">Explore More Destinations</h3>
      <p className="mb-4">Discover even more amazing places and experiences around the world.</p>
      <a href="/places" className="btn btn-outline-primary btn-lg px-5 fw-bold">Explore More Destinations</a>
    </section>
  </div>
);

export default Attractions;
