import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTravel } from '../context/TravelContext';
import './EnhancedBooking.css';

const EnhancedBooking = () => {
  const { user, addBooking } = useTravel();
  const navigate = useNavigate();
  const location = useLocation();
  const { destination } = location.state || {};

  const [bookingData, setBookingData] = useState({
    // Visitor details
    visitors: [
      { name: '', age: '', idType: 'passport', idNumber: '' }
    ],
    // Add-ons
    addOns: {
      vipPass: false,
      guidedTour: false,
      photography: false,
      audioGuide: false,
      mealPackage: false,
      transportation: false
    },
    // Visit details
    visitDate: '',
    timeSlot: '',
    duration: '2',
    specialRequests: '',
    // Contact info
    contactName: user?.name || '',
    contactEmail: user?.email || '',
    contactPhone: user?.phone || ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addOns = [
    {
      id: 'vipPass',
      name: 'VIP Pass',
      description: 'Skip the line access and priority entry',
      price: 500,
      icon: '👑'
    },
    {
      id: 'guidedTour',
      name: 'Guided Tour',
      description: 'Professional guide with historical insights',
      price: 800,
      icon: '🎧'
    },
    {
      id: 'photography',
      name: 'Photography Package',
      description: 'Professional photography service',
      price: 1200,
      icon: '📸'
    },
    {
      id: 'audioGuide',
      name: 'Audio Guide',
      description: 'Multilingual audio guide device',
      price: 200,
      icon: '🎵'
    },
    {
      id: 'mealPackage',
      name: 'Meal Package',
      description: 'Traditional local cuisine lunch',
      price: 600,
      icon: '🍽️'
    },
    {
      id: 'transportation',
      name: 'Transportation',
      description: 'Round-trip transportation from hotel',
      price: 400,
      icon: '🚌'
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleVisitorChange = (index, field, value) => {
    const newVisitors = [...bookingData.visitors];
    newVisitors[index][field] = value;
    setBookingData(prev => ({ ...prev, visitors: newVisitors }));
  };

  const addVisitor = () => {
    setBookingData(prev => ({
      ...prev,
      visitors: [...prev.visitors, { name: '', age: '', idType: 'passport', idNumber: '' }]
    }));
  };

  const removeVisitor = (index) => {
    if (bookingData.visitors.length > 1) {
      const newVisitors = bookingData.visitors.filter((_, i) => i !== index);
      setBookingData(prev => ({ ...prev, visitors: newVisitors }));
    }
  };

  const handleAddOnChange = (addOnId, checked) => {
    setBookingData(prev => ({
      ...prev,
      addOns: { ...prev.addOns, [addOnId]: checked }
    }));
  };

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const calculateTotal = () => {
    const basePrice = destination?.basePrice || 200;
    const addOnsTotal = Object.entries(bookingData.addOns)
      .filter(([_, selected]) => selected)
      .reduce((total, [addOnId, _]) => {
        const addOn = addOns.find(a => a.id === addOnId);
        return total + (addOn?.price || 0);
      }, 0);
    
    return (basePrice + addOnsTotal) * bookingData.visitors.length;
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const booking = {
        id: Date.now(),
        destination,
        ...bookingData,
        totalAmount: calculateTotal(),
        bookingDate: new Date().toISOString(),
        status: 'pending_confirmation'
      };

      addBooking(booking);
      navigate('/confirmation', { state: { booking } });
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!destination) {
    return (
      <div className="booking-container">
        <div className="error-state">
          <h2>No destination selected</h2>
          <p>Please select a destination to continue with booking.</p>
          <button onClick={() => navigate('/destinations')} className="cta-button">
            Browse Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <div className="booking-header">
        <h1 className="page-title">
          <span className="hindi-text">बुकिंग</span>
          <span className="english-text">Booking</span>
        </h1>
        <div className="booking-progress">
          <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Visitor Details</span>
          </div>
          <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Add-ons</span>
          </div>
          <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Review</span>
          </div>
        </div>
      </div>

      <div className="booking-content">
        <div className="booking-main">
          <div className="destination-card">
            <img src={destination.image} alt={destination.name} />
            <div className="destination-info">
              <h3>{destination.name} ({destination.hindiName})</h3>
              <p>{destination.description}</p>
              <div className="destination-details">
                <span className="detail-item">📍 {destination.location}</span>
                <span className="detail-item">⏰ {destination.duration}</span>
                <span className="detail-item">💰 ₹{destination.basePrice || 200}</span>
              </div>
            </div>
          </div>

          {currentStep === 1 && (
            <div className="step-content">
              <h2>Visitor Information</h2>
              {bookingData.visitors.map((visitor, index) => (
                <div key={index} className="visitor-form">
                  <div className="visitor-header">
                    <h3>Visitor {index + 1}</h3>
                    {bookingData.visitors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVisitor(index)}
                        className="remove-visitor-btn"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        value={visitor.name}
                        onChange={(e) => handleVisitorChange(index, 'name', e.target.value)}
                        required
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Age *</label>
                      <input
                        type="number"
                        value={visitor.age}
                        onChange={(e) => handleVisitorChange(index, 'age', e.target.value)}
                        required
                        min="1"
                        max="120"
                        placeholder="Age"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>ID Type *</label>
                      <select
                        value={visitor.idType}
                        onChange={(e) => handleVisitorChange(index, 'idType', e.target.value)}
                        required
                      >
                        <option value="passport">Passport</option>
                        <option value="aadhar">Aadhar Card</option>
                        <option value="driving">Driving License</option>
                        <option value="voter">Voter ID</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>ID Number *</label>
                      <input
                        type="text"
                        value={visitor.idNumber}
                        onChange={(e) => handleVisitorChange(index, 'idNumber', e.target.value)}
                        required
                        placeholder="Enter ID number"
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              <button type="button" onClick={addVisitor} className="add-visitor-btn">
                + Add Another Visitor
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="step-content">
              <h2>Select Add-ons</h2>
              <div className="addons-grid">
                {addOns.map(addOn => (
                  <div key={addOn.id} className={`addon-card ${bookingData.addOns[addOn.id] ? 'selected' : ''}`}>
                    <input
                      type="checkbox"
                      id={addOn.id}
                      checked={bookingData.addOns[addOn.id]}
                      onChange={(e) => handleAddOnChange(addOn.id, e.target.checked)}
                      className="addon-checkbox"
                    />
                    <label htmlFor={addOn.id} className="addon-content">
                      <div className="addon-icon">{addOn.icon}</div>
                      <div className="addon-info">
                        <h3>{addOn.name}</h3>
                        <p>{addOn.description}</p>
                        <div className="addon-price">₹{addOn.price}</div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="step-content">
              <h2>Visit Details & Review</h2>
              
              <div className="visit-details">
                <div className="form-group">
                  <label>Visit Date *</label>
                  <input
                    type="date"
                    value={bookingData.visitDate}
                    onChange={(e) => handleInputChange('visitDate', e.target.value)}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Time Slot *</label>
                    <select
                      value={bookingData.timeSlot}
                      onChange={(e) => handleInputChange('timeSlot', e.target.value)}
                      required
                    >
                      <option value="">Select time slot</option>
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Duration (hours)</label>
                    <select
                      value={bookingData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                    >
                      <option value="1">1 hour</option>
                      <option value="2">2 hours</option>
                      <option value="3">3 hours</option>
                      <option value="4">4+ hours</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Special Requests</label>
                  <textarea
                    value={bookingData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    placeholder="Any special requirements or requests..."
                    rows="3"
                  />
                </div>
              </div>

              <div className="contact-details">
                <h3>Contact Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Contact Name *</label>
                    <input
                      type="text"
                      value={bookingData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Contact Phone *</label>
                    <input
                      type="tel"
                      value={bookingData.contactPhone}
                      onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Contact Email *</label>
                  <input
                    type="email"
                    value={bookingData.contactEmail}
                    onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          <div className="booking-actions">
            {currentStep > 1 && (
              <button onClick={handlePrevious} className="btn-secondary">
                Previous
              </button>
            )}
            {currentStep < 3 ? (
              <button onClick={handleNext} className="btn-primary">
                Next
              </button>
            ) : (
              <button 
                onClick={handleSubmit} 
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Proceed to Confirmation'}
              </button>
            )}
          </div>
        </div>

        <div className="booking-sidebar">
          <div className="booking-summary">
            <h3>Booking Summary</h3>
            <div className="summary-item">
              <span>Base Price (per person)</span>
              <span>₹{destination.basePrice || 200}</span>
            </div>
            <div className="summary-item">
              <span>Number of Visitors</span>
              <span>{bookingData.visitors.length}</span>
            </div>
            
            {Object.entries(bookingData.addOns).some(([_, selected]) => selected) && (
              <div className="addons-summary">
                <h4>Selected Add-ons:</h4>
                {Object.entries(bookingData.addOns)
                  .filter(([_, selected]) => selected)
                  .map(([addOnId, _]) => {
                    const addOn = addOns.find(a => a.id === addOnId);
                    return (
                      <div key={addOnId} className="summary-item">
                        <span>{addOn.name}</span>
                        <span>₹{addOn.price}</span>
                      </div>
                    );
                  })}
              </div>
            )}
            
            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{calculateTotal()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedBooking;
