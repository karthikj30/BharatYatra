import React from 'react';
import './DestinationCard.css';

const DestinationCard = ({ destination, onAddToItinerary, onBookNow, isSelected }) => {
  const {
    name,
    hindiName,
    image,
    description,
    highlights,
    duration,
    bestTime,
    price,
    culturalSignificance
  } = destination;

  return (
    <div className={`destination-card ${isSelected ? 'selected' : ''}`}>
      <div className="card-image-container">
        <img src={image} alt={name} className="card-image" />
        <div className="card-overlay">
          <div className="card-badge">
            <span className="hindi-name">{hindiName}</span>
          </div>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3 className="destination-name">{name}</h3>
          <div className="destination-price">{price}</div>
        </div>

        <p className="destination-description">{description}</p>

        <div className="destination-details">
          <div className="detail-item">
            <span className="detail-label">Duration:</span>
            <span className="detail-value">{duration}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Best Time:</span>
            <span className="detail-value">{bestTime}</span>
          </div>
        </div>

        <div className="highlights-section">
          <h4 className="highlights-title">Key Highlights:</h4>
          <div className="highlights-list">
            {highlights.map((highlight, index) => (
              <span key={index} className="highlight-tag">
                {highlight}
              </span>
            ))}
          </div>
        </div>

        <div className="cultural-info">
          <h4 className="cultural-title">Cultural Significance:</h4>
          <p className="cultural-text">{culturalSignificance}</p>
        </div>

        <div className="card-actions">
          <button
            className={`action-btn add-btn ${isSelected ? 'selected' : ''}`}
            onClick={() => onAddToItinerary(destination)}
          >
            {isSelected ? '✓ Added to Itinerary' : '+ Add to Itinerary'}
          </button>
          <button
            className="action-btn book-btn"
            onClick={() => onBookNow(destination)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
