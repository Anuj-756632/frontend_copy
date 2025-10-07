import React from 'react';
import NavBar from '../components/NavBar';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <NavBar />
      <header className="home-header">
        <h1>Welcome to Flight Booking</h1>
        <p>Your journey starts here. Book flights easily and securely.</p>
        <button className="cta-button">Start Booking</button>
      </header>
      <section className="features">
        <div className="feature">
          <h2>Search Flights</h2>
          <p>Find the best flights for your destination.</p>
        </div>
        <div className="feature">
          <h2>Book Instantly</h2>
          <p>Secure your seat with our fast booking process.</p>
        </div>
        <div className="feature">
          <h2>Manage Trips</h2>
          <p>View and manage your bookings anytime.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
