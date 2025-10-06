import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';

const PLACES = [
  {
    name: 'Santorini, Greece',
    img: 'https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/santorini-jtr/soc2-pyrgos-village-and-fira-town-with-wine-tasting/stock-photo-fira-town-volcano-sea-santorini_149799614.jpg?w=1024',
    desc: 'Experience the beauty of the Aegean Sea and white-washed villages.',
    details: 'Santorini is one of the most iconic islands in Greece, known for its stunning sunsets, white-washed buildings with blue domes, and breathtaking views of the Aegean Sea. Explore the charming villages of Oia and Fira, relax on unique volcanic beaches, and enjoy world-class Mediterranean cuisine. The island is also rich in history, with ancient ruins and archaeological sites to discover.'
  },
  {
    name: 'Paris, France',
    img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    desc: 'The city of lights, romance, and world-class cuisine.',
    details: 'Paris, the capital of France, is famed for its art, fashion, gastronomy, and culture. Visit the Eiffel Tower, stroll along the Seine, and explore world-renowned museums like the Louvre and Musée d’Orsay. Enjoy delicious pastries at Parisian cafés, shop in chic boutiques, and experience the city’s vibrant nightlife. Paris is a city that inspires romance and creativity at every turn.'
  },
  {
    name: 'Maldives',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGuaAvAMBIS4VZ8bxJebcY098-s5YRbuYRg&s',
    desc: 'Crystal clear waters and luxury resorts for the perfect escape.',
    details: 'The Maldives is a tropical paradise in the Indian Ocean, made up of over 1,000 coral islands. It’s famous for its crystal-clear turquoise waters, vibrant coral reefs, and luxurious overwater bungalows. Enjoy snorkeling, diving, and water sports, or simply relax on pristine white-sand beaches. The Maldives is the ultimate destination for honeymooners and those seeking tranquility.'
  },
  {
    name: 'Tokyo, Japan',
    img:'https://lp-cms-production.imgix.net/2025-07/shutterstock247901467.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop',
    desc: 'A vibrant blend of tradition and technology in Asia\'s heart.',
    details: 'Tokyo is a dazzling metropolis where ancient traditions meet cutting-edge technology. Explore historic temples and shrines, experience the energy of Shibuya Crossing, and savor world-class sushi. The city offers unique shopping, entertainment, and cultural experiences, from cherry blossom viewing in spring to vibrant festivals year-round.'
  },
  {
    name: 'New York, USA',
    img: 'https://www.travelguide.net/media/new-york.jpeg',
    desc: 'The city that never sleeps, with iconic landmarks and culture.',
    details: 'New York City is a global hub for art, fashion, food, and entertainment. Visit Times Square, Central Park, and the Statue of Liberty. Explore diverse neighborhoods, world-class museums, and Broadway shows. NYC’s energy is unmatched, offering something for everyone, day or night.'
  },
  {
    name: 'Rome, Italy',
    img: 'https://www.cuddlynest.com/blog/wp-content/uploads/2022/04/top-attractions-rome-colosseum_2.jpg',
    desc: 'Ancient ruins, art, and the best pasta in the world.',
    details: 'Rome is a city where history comes alive. Marvel at the Colosseum, Roman Forum, and Pantheon. Wander through charming piazzas, enjoy authentic Italian gelato, and admire Renaissance art in the Vatican Museums. Rome’s blend of ancient wonders and modern life makes it a must-visit destination.'
  },
  {
    name: 'Sydney, Australia',
    img: 'https://www.flightgift.com/media/wp/FG/2024/07/Skincare-30th-birthday-gifts-for-her-3.webp',
    desc: 'Opera House, beaches, and a vibrant city life.',
    details: 'Sydney is Australia’s largest city, known for its iconic Opera House and Harbour Bridge. Relax on Bondi Beach, explore the Royal Botanic Garden, and enjoy a thriving food and arts scene. Sydney offers a perfect mix of outdoor adventure and cosmopolitan culture.'
  },
  {
    name: 'Lagos, Nigeria',
    img: 'https://news.delta.com/sites/default/files/2025-01/adobestock_359316984.jpeg',
    desc: 'Vibrant city life, beautiful beaches, and rich Nigerian culture.',
    details: 'Lagos is the largest city in Nigeria and a major cultural and economic center in Africa. Discover lively markets, beautiful Atlantic beaches, and a dynamic music and arts scene. Visit Lekki Conservation Centre, explore the National Museum, and experience the city’s energetic nightlife and delicious cuisine.'
  },
  {
    name: 'Dubai, UAE',
    img: 'https://tatagency.com/uploads/Blog/1712653544.jpg',
    desc: 'Luxury shopping, ultramodern architecture, and lively nightlife.',
    details: 'Dubai is a city of superlatives, home to the world’s tallest building, luxurious shopping malls, and stunning desert landscapes. Enjoy thrilling desert safaris, visit the Palm Jumeirah, and experience a blend of traditional souks and futuristic attractions. Dubai is a playground for luxury and adventure.'
  },
  {
    name: 'Rio de Janeiro, Brazil',
    img: 'https://www.mauriciotravels.com/wp-content/uploads/2023/10/rio.jpg',
    desc: 'Carnival, beaches, and the Christ the Redeemer statue.',
    details: 'Rio de Janeiro is famous for its breathtaking landscapes, Copacabana and Ipanema beaches, and the iconic Christ the Redeemer statue. Experience the energy of Carnival, hike up Sugarloaf Mountain, and enjoy samba music and vibrant street life.'
  },
  {
    name: 'London, UK',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8CGkNbY_ZfoK0uK5j2oQZ0oyt63aFrpfKsQ&s',
    desc: 'History, culture, and the River Thames.',
    details: 'London is a city steeped in history and culture. Visit Buckingham Palace, the Tower of London, and the British Museum. Enjoy West End theatre, world-class dining, and strolls along the River Thames. London’s diversity and vibrancy make it a top global destination.'
  },
  {
    name: 'Barcelona, Spain',
    img: 'https://d3dqioy2sca31t.cloudfront.net/Projects/cms/production/000/020/484/original/d0531471711b367b94abfd4dbc29e6ae/spain-barcelona-sagrada-familia-080416-az.jpg',
    desc: 'Gaudi architecture and Mediterranean beaches.',
    details: 'Barcelona is renowned for its unique architecture by Antoni Gaudí, including the Sagrada Familia and Park Güell. Relax on Mediterranean beaches, explore the Gothic Quarter, and enjoy delicious tapas. The city’s lively atmosphere and artistic heritage are unforgettable.'
  },
  {
    name: 'Istanbul, Turkey',
    img: 'https://muze.gen.tr/images/hagia_sophia_mosque.jpg',
    desc: 'Where East meets West, rich in history and culture.',
    details: 'Istanbul bridges Europe and Asia, offering a rich tapestry of history, culture, and cuisine. Visit the Hagia Sophia, Blue Mosque, and Grand Bazaar. Enjoy Bosphorus cruises, Turkish delights, and the city’s vibrant street life.'
  },
  {
    name: 'Banff, Canada',
    img: 'https://www.banff-springs-hotel.com/content/uploads/2022/11/Peyto-Lake-Banff-National-Park.jpeg',
    desc: 'Majestic mountains and turquoise lakes.',
    details: 'Banff National Park is a natural wonder in the Canadian Rockies. Marvel at turquoise lakes like Lake Louise and Moraine Lake, hike scenic trails, and spot wildlife. The charming town of Banff offers cozy lodges, hot springs, and breathtaking mountain views.'
  },
  {
    name: 'Queenstown, New Zealand',
    img: 'https://myqueenstowndiary.com/wp-content/uploads/2020/12/Queenstown-waterfront-in-summer-in-New-Zealand.jpg',
    desc: 'Adventure capital with breathtaking scenery.',
    details: 'Queenstown is New Zealand’s adventure capital, set on the shores of Lake Wakatipu and surrounded by the Southern Alps. Try bungee jumping, skydiving, or jet boating, and enjoy stunning landscapes featured in the Lord of the Rings films.'
  },
  {
    name: 'Petra, Jordan',
    img: 'https://www.beinharimtours.com/wwwroot/uploads/articles/temp/64e080d6-8608-4cea-a8d5-28527c18c6aa.jpg',
    desc: 'Ancient city carved into rose-red cliffs.',
    details: 'Petra is a UNESCO World Heritage Site and one of the New Seven Wonders of the World. Explore the ancient city carved into rose-red cliffs, walk through the Siq, and marvel at the Treasury and Monastery. Petra’s history and beauty are awe-inspiring.'
  },
  {
    name: 'Bali, Indonesia',
    img: 'https://www.outlooktravelmag.com/media/bali-1-1679062958.profileImage.2x-1536x884.webp',
    desc: 'Tropical paradise with beaches and temples.',
    details: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs. Experience vibrant culture, traditional dance, and spiritual temples. Bali is a haven for surfers, yogis, and anyone seeking relaxation.'
  },
  {
    name: 'Machu Picchu, Peru',
    img: 'https://cdn.mos.cms.futurecdn.net/WFJBpzs4J5x3uvbeKdnm3i-1200-80.jpg',
    desc: 'Lost city of the Incas in the Andes.',
    details: 'Machu Picchu is an ancient Incan city set high in the Andes Mountains. Hike the Inca Trail, explore the mysterious ruins, and take in panoramic views. Machu Picchu is a bucket-list destination for history buffs and adventurers.'
  },
  {
    name: 'Prague, Czech Republic',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEphCmzoGG_qzVlCQpNG4tf4gHaFvv1d1l4w&s',
    desc: 'Fairytale city of spires and cobblestone streets.',
    details: 'Prague is a fairytale city with a rich history, stunning architecture, and vibrant culture. Wander through Old Town Square, cross the Charles Bridge, and visit Prague Castle. Enjoy hearty Czech cuisine and lively pubs.'
  },
  {
    name: 'Singapore',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    desc: 'Futuristic city with lush gardens and great food.',
    details: 'Singapore is a modern city-state known for its cleanliness, green spaces, and multicultural cuisine. Visit Gardens by the Bay, Marina Bay Sands, and vibrant hawker centers. Singapore blends tradition and innovation seamlessly.'
  },
  {
    name: 'Cairo, Egypt',
    img: 'https://e3i56gdwa3o.exactdn.com/wp-content/uploads/2016/12/cairo-egypt-citadel-view.jpg?strip=all&lossy=1&quality=80&ssl=1',
    desc: 'Home of the pyramids and ancient wonders.',
    details: 'Cairo is Egypt’s sprawling capital, set on the Nile River. Explore the Pyramids of Giza, the Sphinx, and the Egyptian Museum. Discover bustling bazaars, ancient mosques, and the city’s vibrant street life.'
  },
  {
    name: 'Venice, Italy',
    img: 'https://www.iwanderlista.com/wp-content/uploads/2020/09/Venice-Italy-67-1027x685.jpg',
    desc: 'Romantic canals and Renaissance art.',
    details: 'Venice is a city built on water, famous for its romantic canals, gondola rides, and Renaissance art. Visit St. Mark’s Basilica, the Doge’s Palace, and enjoy authentic Italian cuisine in charming piazzas.'
  },
  {
    name: 'Bangkok, Thailand',
    img: 'https://www.nomadicmatt.com/wp-content/uploads/2018/07/bangkok4top.jpg',
    desc: 'Bustling city with vibrant street life and temples.',
    details: 'Bangkok is Thailand’s capital, known for ornate shrines, vibrant street life, and delicious food. Explore the Grand Palace, Wat Pho, and bustling markets. Enjoy river cruises, rooftop bars, and the city’s energetic nightlife.'
  },
  {
    name: 'Los Angeles, USA',
    img: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/475000/475457-Los-Angeles.jpg',
    desc: 'Hollywood, beaches, and endless sunshine.',
    details: 'Los Angeles is a sprawling city in Southern California, famed for Hollywood, beautiful beaches, and year-round sunshine. Visit the Hollywood Walk of Fame, Santa Monica Pier, and Griffith Observatory. LA offers world-class shopping, dining, and entertainment.'
  },
];

const PLACES_PER_PAGE = 6;


// Generate random ratings for demo
const getRating = (name) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return (Math.abs(hash) % 20) / 4 + 3; // 3.0 - 7.0
};

const Places = () => {
  const [page, setPage] = useState(1);
  const { wishlist, addToWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();
  const totalPages = Math.ceil(PLACES.length / PLACES_PER_PAGE);
  const startIdx = (page - 1) * PLACES_PER_PAGE;
  const currentPlaces = PLACES.slice(startIdx, startIdx + PLACES_PER_PAGE);

  const handleViewDetails = (place) => {
    navigate(`/places/${encodeURIComponent(place.name)}`, { state: { place: { ...place, rating: getRating(place.name) } } });
  };

  const handleAddToWishlist = (place) => {
    addToWishlist(place);
  };

  return (
    <div style={{overflowX: 'hidden'}}>
      <h2 className="mb-4 fw-bold text-primary">Explore Places</h2>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mb-4">
        {currentPlaces.map((place, idx) => (
          <div className="col" key={place.name + idx}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={place.img} className="card-img-top img-zoom" alt={place.name} style={{height: '300px', width: '100%', minWidth: '0', objectFit: 'cover'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{place.name}</h5>
                <div className="mb-2 d-flex align-items-center gap-2">
                  <span className="d-flex align-items-center px-3 py-1 fw-bold shadow-sm" style={{
                    background: 'linear-gradient(90deg, #fbbf24 60%, #f59e42 100%)',
                    color: '#222',
                    borderRadius: '1.5rem',
                    fontSize: '1.1rem',
                    boxShadow: '0 2px 8px rgba(251,191,36,0.15)'
                  }}>
                    <i className="bi bi-star-fill me-1" style={{color: '#fff700', fontSize: '1.3rem', textShadow: '0 1px 4px #fbbf24'}}></i>
                    {getRating(place.name).toFixed(1)}
                  </span>
                  <span className="text-muted small">/ 5.0</span>
                  <span className="d-flex align-items-center" style={{gap: '0.1rem'}}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={`bi ${i < Math.round(getRating(place.name)) ? 'bi-star-fill' : 'bi-star'}`} style={{fontSize: '1.25rem', color: i < Math.round(getRating(place.name)) ? '#ffd700' : '#e0e0e0', filter: i < Math.round(getRating(place.name)) ? 'drop-shadow(0 1px 2px #fbbf24)' : 'none'}}></i>
                    ))}
                  </span>
                </div>
                <p className="card-text flex-fill">{place.desc}</p>
                <div className="d-flex gap-2 mt-2">
                  <button className="btn btn-outline-primary flex-fill" style={{padding: '0.15rem 0.5rem', fontSize: '0.8rem'}} onClick={() => handleViewDetails(place)}>
                    View Details
                  </button>
                  <button
                    className={`btn btn-${wishlist.some(w => w.name === place.name) ? 'success' : 'warning'} flex-fill`}
                    style={{padding: '0.15rem 0.5rem', fontSize: '0.8rem'}} 
                    onClick={() => handleAddToWishlist(place)}
                    disabled={wishlist.some(w => w.name === place.name)}
                  >
                    {wishlist.some(w => w.name === place.name) ? 'In Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      <nav aria-label="Page navigation">
        <ul className="pagination justify-content-center">
          <li className={`page-item${page === 1 ? ' disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page - 1)} disabled={page === 1}>&laquo; Prev</button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => (
            <li key={i} className={`page-item${page === i + 1 ? ' active' : ''}`}>
              <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
            </li>
          ))}
          <li className={`page-item${page === totalPages ? ' disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next &raquo;</button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Places;
