import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Confirmation.css';

const Confirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = location.state || {};

  if (!booking) {
    return (
      <div className="confirmation-container">
        <div className="error-state">
          <h2>No booking found</h2>
          <p>Please complete a booking to view confirmation details.</p>
          <button onClick={() => navigate('/destinations')} className="cta-button">
            Browse Destinations
          </button>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    navigate('/payment', { state: { booking } });
  };

  const handleModify = () => {
    navigate('/booking', { state: { destination: booking.destination } });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString || 'Not specified';
  };

  return (
    <div className="confirmation-container">
      <div className="confirmation-header">
        <h1 className="page-title">
          <span className="hindi-text">पुष्टि</span>
          <span className="english-text">Booking Confirmation</span>
        </h1>
      </div>

      <div className="confirmation-content">
        <div className="booking-details">
          <div className="destination-section">
            <h2>Destination Details</h2>
            <div className="destination-card">
              <img src={booking.destination.image} alt={booking.destination.name} />
              <div className="destination-info">
                <h3>{booking.destination.name} ({booking.destination.hindiName})</h3>
                <p>{booking.destination.description}</p>
                <div className="destination-meta">
                  <span className="meta-item">📍 {booking.destination.location || 'India'}</span>
                  <span className="meta-item">⏰ {booking.destination.duration || '2-3 hours'}</span>
                  <span className="meta-item">💰 ₹{booking.destination.basePrice || 200} per person</span>
                </div>
              </div>
            </div>
          </div>

          <div className="visitors-section">
            <h2>Visitor Information</h2>
            <div className="visitors-list">
              {booking.visitors.map((visitor, index) => (
                <div key={index} className="visitor-card">
                  <div className="visitor-header">
                    <h4>Visitor {index + 1}</h4>
                    <span className="visitor-age">Age: {visitor.age}</span>
                  </div>
                  <div className="visitor-details">
                    <p><strong>Name:</strong> {visitor.name}</p>
                    <p><strong>ID Type:</strong> {visitor.idType}</p>
                    <p><strong>ID Number:</strong> {visitor.idNumber}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="visit-details-section">
            <h2>Visit Details</h2>
            <div className="visit-info">
              <div className="info-row">
                <span className="info-label">Visit Date:</span>
                <span className="info-value">{formatDate(booking.visitDate)}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Time Slot:</span>
                <span className="info-value">{formatTime(booking.timeSlot)}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Duration:</span>
                <span className="info-value">{booking.duration} hours</span>
              </div>
              {booking.specialRequests && (
                <div className="info-row">
                  <span className="info-label">Special Requests:</span>
                  <span className="info-value">{booking.specialRequests}</span>
                </div>
              )}
            </div>
          </div>

          <div className="addons-section">
            <h2>Selected Add-ons</h2>
            {Object.entries(booking.addOns).some(([_, selected]) => selected) ? (
              <div className="addons-list">
                {Object.entries(booking.addOns)
                  .filter(([_, selected]) => selected)
                  .map(([addOnId, _]) => {
                    const addOnNames = {
                      vipPass: 'VIP Pass',
                      guidedTour: 'Guided Tour',
                      photography: 'Photography Package',
                      audioGuide: 'Audio Guide',
                      mealPackage: 'Meal Package',
                      transportation: 'Transportation'
                    };
                    const addOnPrices = {
                      vipPass: 500,
                      guidedTour: 800,
                      photography: 1200,
                      audioGuide: 200,
                      mealPackage: 600,
                      transportation: 400
                    };
                    return (
                      <div key={addOnId} className="addon-item">
                        <span className="addon-name">{addOnNames[addOnId]}</span>
                        <span className="addon-price">₹{addOnPrices[addOnId]}</span>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <p className="no-addons">No add-ons selected</p>
            )}
          </div>

          <div className="contact-section">
            <h2>Contact Information</h2>
            <div className="contact-info">
              <div className="info-row">
                <span className="info-label">Contact Name:</span>
                <span className="info-value">{booking.contactName}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{booking.contactEmail}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Phone:</span>
                <span className="info-value">{booking.contactPhone}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <h2>Booking Summary</h2>
          <div className="summary-card">
            <div className="summary-item">
              <span>Base Price (per person)</span>
              <span>₹{booking.destination.basePrice || 200}</span>
            </div>
            <div className="summary-item">
              <span>Number of Visitors</span>
              <span>{booking.visitors.length}</span>
            </div>
            <div className="summary-item">
              <span>Subtotal</span>
              <span>₹{(booking.destination.basePrice || 200) * booking.visitors.length}</span>
            </div>
            
            {Object.entries(booking.addOns).some(([_, selected]) => selected) && (
              <>
                <div className="summary-divider"></div>
                <div className="summary-section">
                  <h4>Add-ons:</h4>
                  {Object.entries(booking.addOns)
                    .filter(([_, selected]) => selected)
                    .map(([addOnId, _]) => {
                      const addOnNames = {
                        vipPass: 'VIP Pass',
                        guidedTour: 'Guided Tour',
                        photography: 'Photography Package',
                        audioGuide: 'Audio Guide',
                        mealPackage: 'Meal Package',
                        transportation: 'Transportation'
                      };
                      const addOnPrices = {
                        vipPass: 500,
                        guidedTour: 800,
                        photography: 1200,
                        audioGuide: 200,
                        mealPackage: 600,
                        transportation: 400
                      };
                      return (
                        <div key={addOnId} className="summary-item">
                          <span>{addOnNames[addOnId]} × {booking.visitors.length}</span>
                          <span>₹{addOnPrices[addOnId] * booking.visitors.length}</span>
                        </div>
                      );
                    })}
                </div>
              </>
            )}
            
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{booking.totalAmount}</span>
            </div>
          </div>

          <div className="confirmation-actions">
            <button onClick={handleModify} className="btn-secondary">
              Modify Booking
            </button>
            <button onClick={handleConfirm} className="btn-primary">
              Confirm & Proceed to Payment
            </button>
          </div>

          <div className="booking-terms">
            <h4>Important Information:</h4>
            <ul>
              <li>Please arrive 15 minutes before your scheduled time slot</li>
              <li>Valid ID proof is required for entry</li>
              <li>Booking confirmation will be sent to your email</li>
              <li>Cancellation policy: 24 hours notice required for full refund</li>
              <li>Weather conditions may affect outdoor activities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
