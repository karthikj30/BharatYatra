import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTravel } from '../context/TravelContext';
import DestinationCard from './DestinationCard';
import './Destinations.css';

const Destinations = () => {
  const { destinations, addToItinerary, selectedDestinations } = useTravel();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filteredDestinations = destinations.filter(dest => {
    if (filter === 'all') return true;
    if (filter === 'selected') return selectedDestinations.some(selected => selected.id === dest.id);
    return dest.name.toLowerCase().includes(filter.toLowerCase());
  });

  const handleAddToItinerary = (destination) => {
    addToItinerary(destination);
  };

  const handleBookNow = (destination) => {
    navigate('/booking', { state: { destination } });
  };


  return (
    <div className="destinations-container">
      <div className="destinations-header">
        <h1 className="page-title">
          <span className="hindi-text">स्मारक और संग्रहालय</span>
          <span className="english-text">Monuments & Museums</span>
        </h1>
      </div>

      <div className="destinations-controls">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search destinations..."
            className="search-input"
            onChange={(e) => setFilter(e.target.value)}
          />
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'selected' ? 'active' : ''}`}
              onClick={() => setFilter('selected')}
            >
              Selected ({selectedDestinations.length})
            </button>
          </div>
        </div>
      </div>

      <div className="destinations-grid">
        {filteredDestinations.map(destination => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            onAddToItinerary={handleAddToItinerary}
            onBookNow={handleBookNow}
            isSelected={selectedDestinations.some(selected => selected.id === destination.id)}
          />
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No destinations found</h3>
          <p>Try adjusting your search criteria</p>
        </div>
      )}

    </div>
  );
};

export default Destinations;
