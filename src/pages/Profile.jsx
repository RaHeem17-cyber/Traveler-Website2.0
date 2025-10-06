import React from 'react';

const team = [
  {
    name: 'Mark Johnson',
    role: 'Founder & CEO',
    img: 'https://randomuser.me/api/portraits/men/45.jpg',
    bio: 'Mark is passionate about connecting people to the world’s most beautiful destinations and creating unforgettable travel experiences.'
  },
  {
    name: 'Sophia Lee',
    role: 'Head of Customer Experience',
    img: 'https://randomuser.me/api/portraits/women/65.jpg',
    bio: 'Sophia ensures every traveler receives top-notch support and personalized recommendations.'
  },
  {
    name: 'Carlos Rivera',
    role: 'Lead Designer',
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'Carlos crafts the vibrant visuals and seamless interfaces that make Traveler’s Destination stand out.'
  },
];

const About = () => (
  <div>
    <section className="mb-5">
      <h2 className="fw-bold text-primary mb-3">About Traveler's Destination</h2>
      <div className="row align-items-center g-4">
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Travelers" className="img-fluid rounded-4 shadow img-zoom" style={{maxHeight: 320, objectFit: 'cover'}} />
        </div>
        <div className="col-md-6">
          <h4 className="fw-bold mb-2">Our Mission</h4>
          <p className="lead mb-3">To inspire and empower people to explore the world, discover new cultures, and create lifelong memories—on time and on budget.</p>
          <p>Traveler’s Destination was founded with a simple idea: make travel accessible, exciting, and stress-free for everyone. We combine vibrant imagery, virtual tours, and seamless booking to help you find and book your dream destination with confidence.</p>
        </div>
      </div>
    </section>

    <section className="mb-5">
      <h3 className="fw-bold text-primary mb-4">Meet Our Team</h3>
      <div className="row g-4">
        {team.map(member => (
          <div className="col-md-4" key={member.name}>
            <div className="card border-0 shadow-sm text-center p-4 h-100">
              <img src={member.img} alt={member.name} className="rounded-circle mx-auto mb-3 img-zoom" style={{width: 100, height: 100, objectFit: 'cover', border: '4px solid #0ea5e9'}} />
              <h5 className="fw-bold mb-1">{member.name}</h5>
              <div className="text-primary mb-2">{member.role}</div>
              <p className="small text-muted mb-0">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-5">
      <h3 className="fw-bold text-primary mb-3">Why Choose Us?</h3>
      <ul className="list-group list-group-flush mb-3">
        <li className="list-group-item bg-transparent"><i className="bi bi-check-circle-fill text-success me-2"></i>Vibrant, high-quality photography and virtual tours</li>
        <li className="list-group-item bg-transparent"><i className="bi bi-check-circle-fill text-success me-2"></i>Easy, secure booking and payment options</li>
        <li className="list-group-item bg-transparent"><i className="bi bi-check-circle-fill text-success me-2"></i>Personalized support and recommendations</li>
        <li className="list-group-item bg-transparent"><i className="bi bi-check-circle-fill text-success me-2"></i>Passionate, experienced team</li>
      </ul>
      <div className="alert alert-info text-center mb-0">
        Ready to start your journey? <a href="/places" className="fw-bold text-primary text-decoration-underline">Explore Destinations</a>
      </div>
    </section>
  </div>
);

export default About;
