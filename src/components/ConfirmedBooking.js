import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ConfirmedBooking.css';

const ConfirmedBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = location.state || {};

  if (!booking) {
    return (
      <div className="confirmed-container">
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

  const handleDownloadTicket = () => {
    // Simulate ticket download
    const ticketData = {
      bookingId: booking.id,
      destination: booking.destination.name,
      visitDate: booking.visitDate,
      timeSlot: booking.timeSlot,
      visitors: booking.visitors.map(v => v.name).join(', '),
      totalAmount: booking.totalAmount
    };
    
    const dataStr = JSON.stringify(ticketData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ticket-${booking.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleManageBooking = () => {
    navigate('/cancellation', { state: { booking } });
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
    <div className="confirmed-container">
      <div className="confirmed-header">
        <div className="success-icon">
          <div className="checkmark">✓</div>
        </div>
        <h1 className="page-title">
          <span className="hindi-text">बुकिंग पुष्टि</span>
          <span className="english-text">Booking Confirmed!</span>
        </h1>
      </div>

      <div className="confirmed-content">
        <div className="booking-details">
          <div className="booking-id-section">
            <h2>Booking Reference</h2>
            <div className="booking-id-card">
              <div className="id-label">Booking ID</div>
              <div className="id-value">#{booking.id}</div>
              <div className="id-status">
                <span className="status-badge confirmed">Confirmed</span>
              </div>
            </div>
          </div>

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
                </div>
              </div>
            </div>
          </div>

          <div className="visit-details-section">
            <h2>Visit Information</h2>
            <div className="visit-info-grid">
              <div className="info-card">
                <div className="info-icon">📅</div>
                <div className="info-content">
                  <div className="info-label">Visit Date</div>
                  <div className="info-value">{formatDate(booking.visitDate)}</div>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">🕐</div>
                <div className="info-content">
                  <div className="info-label">Time Slot</div>
                  <div className="info-value">{formatTime(booking.timeSlot)}</div>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">⏱️</div>
                <div className="info-content">
                  <div className="info-label">Duration</div>
                  <div className="info-value">{booking.duration} hours</div>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">👥</div>
                <div className="info-content">
                  <div className="info-label">Visitors</div>
                  <div className="info-value">{booking.visitors.length} person(s)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="visitors-section">
            <h2>Visitor Details</h2>
            <div className="visitors-list">
              {booking.visitors.map((visitor, index) => (
                <div key={index} className="visitor-card">
                  <div className="visitor-number">#{index + 1}</div>
                  <div className="visitor-details">
                    <h4>{visitor.name}</h4>
                    <p>Age: {visitor.age} years</p>
                    <p>ID: {visitor.idType} - {visitor.idNumber}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {Object.entries(booking.addOns).some(([_, selected]) => selected) && (
            <div className="addons-section">
              <h2>Selected Add-ons</h2>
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
                    const addOnIcons = {
                      vipPass: '👑',
                      guidedTour: '🎧',
                      photography: '📸',
                      audioGuide: '🎵',
                      mealPackage: '🍽️',
                      transportation: '🚌'
                    };
                    return (
                      <div key={addOnId} className="addon-item">
                        <div className="addon-icon">{addOnIcons[addOnId]}</div>
                        <div className="addon-name">{addOnNames[addOnId]}</div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          <div className="payment-section">
            <h2>Payment Information</h2>
            <div className="payment-info">
              <div className="payment-row">
                <span className="payment-label">Payment Method:</span>
                <span className="payment-value">{booking.payment?.method || 'Card'}</span>
              </div>
              <div className="payment-row">
                <span className="payment-label">Transaction ID:</span>
                <span className="payment-value">{booking.payment?.transactionId || 'TXN' + booking.id}</span>
              </div>
              <div className="payment-row">
                <span className="payment-label">Payment Status:</span>
                <span className="payment-status confirmed">Completed</span>
              </div>
              <div className="payment-row total">
                <span className="payment-label">Total Amount:</span>
                <span className="payment-value">₹{booking.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-actions">
          <div className="action-buttons">
            <button onClick={handleDownloadTicket} className="action-btn primary">
              <span className="btn-icon">📄</span>
              Download Ticket
            </button>
            <button onClick={handleManageBooking} className="action-btn secondary">
              <span className="btn-icon">⚙️</span>
              Manage Booking
            </button>
            <button onClick={() => navigate('/destinations')} className="action-btn tertiary">
              <span className="btn-icon">🏛️</span>
              Book Another
            </button>
          </div>

          <div className="important-info">
            <h3>Important Information</h3>
            <div className="info-list">
              <div className="info-item">
                <span className="info-icon">⏰</span>
                <span>Please arrive 15 minutes before your scheduled time slot</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🆔</span>
                <span>Valid ID proof is required for entry</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <span>Confirmation email sent to {booking.contactEmail}</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📱</span>
                <span>Show this booking ID at the entrance</span>
              </div>
              <div className="info-item">
                <span className="info-icon">🌤️</span>
                <span>Weather conditions may affect outdoor activities</span>
              </div>
            </div>
          </div>

          <div className="contact-support">
            <h3>Need Help?</h3>
            <p>If you have any questions or need assistance, please contact our support team:</p>
            <div className="support-contacts">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+91 98765 43210</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>support@bharatyatra.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <span>Live Chat Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmedBooking;
