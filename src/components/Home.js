import React from 'react';

const Home = () => {
  const events = [
    {
      id: 1,
      title: "Web Development Workshop",
      date: "January 20, 2024",
      description: "Learn modern web development with React and Node.js",
      image: "https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Web+Dev"
    },
    {
      id: 2,
      title: "AI & Machine Learning Seminar",
      date: "January 25, 2024",
      description: "Introduction to artificial intelligence and ML concepts",
      image: "https://via.placeholder.com/300x200/2196F3/FFFFFF?text=AI+ML"
    },
    {
      id: 3,
      title: "Hackathon 2024",
      date: "February 5-6, 2024",
      description: "24-hour coding competition with amazing prizes",
      image: "https://via.placeholder.com/300x200/FF9800/FFFFFF?text=Hackathon"
    }
  ];

  const teamMembers = [
    { name: "John Doe", role: "President", image: "https://via.placeholder.com/150x150/9C27B0/FFFFFF?text=JD" },
    { name: "Jane Smith", role: "Vice President", image: "https://via.placeholder.com/150x150/E91E63/FFFFFF?text=JS" },
    { name: "Mike Johnson", role: "Technical Lead", image: "https://via.placeholder.com/150x150/3F51B5/FFFFFF?text=MJ" },
    { name: "Sarah Williams", role: "Event Coordinator", image: "https://via.placeholder.com/150x150/009688/FFFFFF?text=SW" }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to CSI Club SVCE</h1>
          <p>Computer Society of India - Sri Venkateswara College of Engineering</p>
          <p>Empowering students with technology and innovation</p>
          <a href="/register" className="cta-button">Join Us Today</a>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>About CSI Club</h2>
          <div className="about-content">
            <div className="about-text">
              <p>The Computer Society of India (CSI) is the first and largest body of computer professionals in India. Our SVCE chapter is dedicated to fostering technical excellence, innovation, and professional development among students.</p>
              <p>We organize workshops, seminars, hackathons, and technical events to help students stay updated with the latest technologies and industry trends.</p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <h3>200+</h3>
                <p>Active Members</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>Events Per Year</p>
              </div>
              <div className="stat">
                <h3>15+</h3>
                <p>Workshops</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="events">
        <div className="container">
          <h2>Upcoming Events</h2>
          <div className="events-grid">
            {events.map(event => (
              <div key={event.id} className="event-card">
                <img src={event.image} alt={event.title} className="event-image" />
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <p className="event-date">{event.date}</p>
                  <p className="event-description">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member">
                <img src={member.image} alt={member.name} className="member-image" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>Email</h3>
              <p>csi@svce.ac.in</p>
            </div>
            <div className="contact-item">
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
            <div className="contact-item">
              <h3>Location</h3>
              <p>CSI Club Room, Computer Science Department<br />SVCE Campus, Chennai</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
