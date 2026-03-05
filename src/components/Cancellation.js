import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTravel } from '../context/TravelContext';
import './Cancellation.css';

const Cancellation = () => {
  const { updateBooking } = useTravel();
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = location.state || {};

  const [cancellationData, setCancellationData] = useState({
    reason: '',
    additionalComments: '',
    refundMethod: 'original'
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const cancellationReasons = [
    'Change of plans',
    'Weather conditions',
    'Health issues',
    'Travel restrictions',
    'Found better alternative',
    'Personal emergency',
    'Other'
  ];

  const refundMethods = [
    { id: 'original', name: 'Original Payment Method', description: 'Refund to the same card/account used for payment' },
    { id: 'bank', name: 'Bank Transfer', description: 'Direct transfer to your bank account' },
    { id: 'wallet', name: 'Digital Wallet', description: 'Refund to your digital wallet' }
  ];

  const handleInputChange = (field, value) => {
    setCancellationData(prev => ({ ...prev, [field]: value }));
  };

  const calculateRefundAmount = () => {
    const totalAmount = booking?.totalAmount || 0;
    const visitDate = new Date(booking?.visitDate);
    const currentDate = new Date();
    const daysDifference = Math.ceil((visitDate - currentDate) / (1000 * 60 * 60 * 24));

    if (daysDifference >= 7) {
      return { amount: totalAmount, percentage: 100, type: 'Full Refund' };
    } else if (daysDifference >= 3) {
      return { amount: totalAmount * 0.8, percentage: 80, type: '80% Refund' };
    } else if (daysDifference >= 1) {
      return { amount: totalAmount * 0.5, percentage: 50, type: '50% Refund' };
    } else {
      return { amount: 0, percentage: 0, type: 'No Refund' };
    }
  };

  const handleCancelBooking = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const refundInfo = calculateRefundAmount();
      const updatedBooking = {
        ...booking,
        status: 'cancelled',
        cancellation: {
          date: new Date().toISOString(),
          reason: cancellationData.reason,
          comments: cancellationData.additionalComments,
          refundAmount: refundInfo.amount,
          refundMethod: cancellationData.refundMethod,
          refundStatus: refundInfo.amount > 0 ? 'pending' : 'not_applicable'
        }
      };

      updateBooking(updatedBooking);
      setShowConfirmation(true);
    } catch (error) {
      console.error('Cancellation failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleBookAgain = () => {
    navigate('/destinations');
  };

  if (!booking) {
    return (
      <div className="cancellation-container">
        <div className="error-state">
          <h2>No booking found</h2>
          <p>Please select a valid booking to cancel.</p>
          <button onClick={() => navigate('/destinations')} className="cta-button">
            Browse Destinations
          </button>
        </div>
      </div>
    );
  }

  if (showConfirmation) {
    const refundInfo = calculateRefundAmount();
    return (
      <div className="cancellation-container">
        <div className="confirmation-success">
          <div className="success-icon">
            <div className="checkmark">✓</div>
          </div>
          <h1 className="page-title">
            <span className="hindi-text">रद्दीकरण पुष्टि</span>
            <span className="english-text">Cancellation Confirmed</span>
          </h1>
          <p className="page-subtitle" style={{textAlign: 'center', display: 'block', width: '100%'}}>
            Your booking has been successfully cancelled. Refund details have been sent to your email.
          </p>

          <div className="refund-summary">
            <h3>Refund Summary</h3>
            <div className="refund-details">
              <div className="refund-item">
                <span>Original Amount:</span>
                <span>₹{booking.totalAmount}</span>
              </div>
              <div className="refund-item">
                <span>Refund Amount:</span>
                <span>₹{refundInfo.amount}</span>
              </div>
              <div className="refund-item">
                <span>Refund Type:</span>
                <span>{refundInfo.type}</span>
              </div>
              <div className="refund-item">
                <span>Processing Time:</span>
                <span>5-7 business days</span>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <button onClick={handleBookAgain} className="btn-primary">
              Book Another Trip
            </button>
            <button onClick={handleGoHome} className="btn-secondary">
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const refundInfo = calculateRefundAmount();
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="cancellation-container">
      <div className="cancellation-header">
        <h1 className="page-title">
          <span className="hindi-text">रद्दीकरण</span>
          <span className="english-text">Cancel Booking</span>
        </h1>
        <p className="page-subtitle" style={{textAlign: 'center', display: 'block', width: '100%'}}>Cancel your booking and request a refund</p>
      </div>

      <div className="cancellation-content">
        <div className="booking-summary">
          <h2>Booking Details</h2>
          <div className="summary-card">
            <div className="booking-info">
              <h3>{booking.destination.name} ({booking.destination.hindiName})</h3>
              <div className="booking-meta">
                <span className="meta-item">📅 {formatDate(booking.visitDate)}</span>
                <span className="meta-item">🕐 {booking.timeSlot}</span>
                <span className="meta-item">👥 {booking.visitors.length} visitors</span>
                <span className="meta-item">💰 ₹{booking.totalAmount}</span>
              </div>
            </div>
            <div className="booking-id">
              <span className="id-label">Booking ID</span>
              <span className="id-value">#{booking.id}</span>
            </div>
          </div>
        </div>

        <div className="refund-policy">
          <h2>Refund Policy</h2>
          <div className="policy-card">
            <div className="policy-item">
              <div className="policy-period">7+ days before visit</div>
              <div className="policy-refund">100% Refund</div>
            </div>
            <div className="policy-item">
              <div className="policy-period">3-6 days before visit</div>
              <div className="policy-refund">80% Refund</div>
            </div>
            <div className="policy-item">
              <div className="policy-period">1-2 days before visit</div>
              <div className="policy-refund">50% Refund</div>
            </div>
            <div className="policy-item">
              <div className="policy-period">Same day or after</div>
              <div className="policy-refund">No Refund</div>
            </div>
          </div>
          
          <div className="your-refund">
            <h3>Your Refund</h3>
            <div className="refund-amount">
              <span className="amount-label">Estimated Refund:</span>
              <span className="amount-value">₹{refundInfo.amount}</span>
              <span className="amount-type">({refundInfo.type})</span>
            </div>
          </div>
        </div>

        <div className="cancellation-form">
          <h2>Cancellation Details</h2>
          <form className="form">
            <div className="form-group">
              <label>Reason for Cancellation *</label>
              <select
                value={cancellationData.reason}
                onChange={(e) => handleInputChange('reason', e.target.value)}
                required
                className="form-input"
              >
                <option value="">Select a reason</option>
                {cancellationReasons.map(reason => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Additional Comments</label>
              <textarea
                value={cancellationData.additionalComments}
                onChange={(e) => handleInputChange('additionalComments', e.target.value)}
                placeholder="Please provide any additional details..."
                rows="4"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Refund Method *</label>
              <div className="refund-methods">
                {refundMethods.map(method => (
                  <div key={method.id} className="refund-method">
                    <input
                      type="radio"
                      id={method.id}
                      name="refundMethod"
                      value={method.id}
                      checked={cancellationData.refundMethod === method.id}
                      onChange={(e) => handleInputChange('refundMethod', e.target.value)}
                      className="method-radio"
                    />
                    <label htmlFor={method.id} className="method-label">
                      <div className="method-name">{method.name}</div>
                      <div className="method-description">{method.description}</div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </form>
        </div>

        <div className="cancellation-actions">
          <button
            onClick={() => navigate(-1)}
            className="btn-secondary"
          >
            Go Back
          </button>
          <button
            onClick={handleCancelBooking}
            disabled={!cancellationData.reason || isProcessing}
            className="btn-danger"
          >
            {isProcessing ? 'Processing...' : 'Cancel Booking'}
          </button>
        </div>

        <div className="cancellation-terms">
          <h3>Important Notes</h3>
          <ul>
            <li>Refunds will be processed within 5-7 business days</li>
            <li>Refund amount depends on the cancellation policy</li>
            <li>Processing fees may apply for certain payment methods</li>
            <li>You will receive a confirmation email once the refund is processed</li>
            <li>For any queries, contact our support team</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Cancellation;
