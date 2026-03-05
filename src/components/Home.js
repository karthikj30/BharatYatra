import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hindi-text">भारत यात्रा</span>
            <span className="english-text">Incredible India</span>
          </h1>
          <p className="hero-subtitle">
            Discover the rich tapestry of Indian culture, heritage, and natural beauty. 
            Plan your perfect journey through the diverse states of India.
          </p>
          <div className="hero-buttons">
            <Link to="/destinations" className="cta-button primary">
              Explore Destinations
            </Link>
            <Link to="/itinerary" className="cta-button secondary">
              Plan Your Trip
            </Link>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="mandala-pattern"></div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose भारत यात्रा?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏛️</div>
              <h3>Rich Heritage</h3>
              <p>Explore ancient temples, royal palaces, and UNESCO World Heritage sites</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎭</div>
              <h3>Cultural Experiences</h3>
              <p>Immerse yourself in traditional festivals, classical arts, and local customs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌄</div>
              <h3>Natural Beauty</h3>
              <p>From snow-capped mountains to pristine beaches, discover India's diverse landscapes</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Culinary Delights</h3>
              <p>Taste authentic regional cuisines and traditional recipes from across India</p>
            </div>
          </div>
        </div>
      </div>

      <div className="quick-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">28</div>
              <div className="stat-label">States</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">40+</div>
              <div className="stat-label">UNESCO Sites</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">22</div>
              <div className="stat-label">Languages</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">365</div>
              <div className="stat-label">Festivals</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
