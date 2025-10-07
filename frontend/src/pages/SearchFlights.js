import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import './SearchFlights.css';

const SearchFlights = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [flights, setFlights] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFlights([]);
    try {
      const response = await fetch(`http://localhost:8087/flights/search/getByFromTo?origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}`);
      if (response.ok) {
        const data = await response.json();
        setFlights(data);
        if (data.length === 0) {
          setError('No flights found for the selected route.');
        }
      } else {
        setError('Failed to search flights. Please try again.');
      }
    } catch (error) {
      setError('Error searching flights. Please check your connection.');
    }
  };

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };



  return (
    <div className="search-flights">
      <NavBar />
      <div className="search-container">
        <h2>Search for Flights</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="from">From</label>
              <input
                type="text"
                id="from"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="Departure City"
                required
              />
            </div>
            <div className="swap-container">
              <button type="button" className="swap-button" onClick={handleSwap}>
                ↔
              </button>
            </div>
            <div className="form-group">
              <label htmlFor="to">To</label>
              <input
                type="text"
                id="to"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Arrival City"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="departure">Departure Date</label>
              <input
                type="date"
                id="departure"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="return">Return Date</label>
              <input
                type="date"
                id="return"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="passengers">Passengers</label>
            <input
              type="number"
              id="passengers"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              min="1"
              required
            />
          </div>
          <button type="submit" className="search-button">Search Flights</button>
        </form>
        {error && <p className="error-message">{error}</p>}
        {flights.length > 0 && (
          <div className="flights-results">
            <h3>Available Flights</h3>
            <ul>
              {flights.map((flight) => (
                <li key={flight.flightId} className="flight-item">
                  <div className="flight-details">
                    <strong>{flight.flightName} ({flight.flightNumber})</strong><br />
                    From: {flight.origin} at {flight.departureTime}<br />
                    To: {flight.destination} at {flight.arrivalTime}<br />
                    Seats: {flight.seats} | Fare: ${flight.fare}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFlights;
