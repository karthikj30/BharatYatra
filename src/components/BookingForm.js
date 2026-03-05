import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import './BookingForm.css';

const BookingForm = ({ destination, onClose }) => {
  const { addBooking } = useTravel();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelers: 1,
    startDate: '',
    endDate: '',
    budget: '',
    specialRequests: '',
    accommodation: 'hotel',
    transport: 'flight'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    const booking = {
      id: Date.now(),
      destination,
      ...formData,
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    };

    addBooking(booking);
    setIsSubmitting(false);
    onClose();
    
    // Show success message
    alert('Booking confirmed! We will contact you soon with more details.');
  };

  return (
    <div className="booking-modal">
      <div className="booking-overlay" onClick={onClose}></div>
      <div className="booking-form-container">
        <div className="booking-header">
          <h2 className="booking-title">
            <span className="hindi-text">बुकिंग फॉर्म</span>
            <span className="english-text">Booking Form</span>
          </h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="destination-info">
          <h3>{destination.name} ({destination.hindiName})</h3>
          <p>{destination.description}</p>
          <div className="destination-price">{destination.price}</div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h4 className="section-title">Personal Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label htmlFor="travelers">Number of Travelers *</label>
                <select
                  id="travelers"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4 className="section-title">Travel Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate">Start Date *</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="endDate">End Date *</label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="accommodation">Accommodation Type</label>
                <select
                  id="accommodation"
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleChange}
                >
                  <option value="hotel">Hotel</option>
                  <option value="resort">Resort</option>
                  <option value="homestay">Homestay</option>
                  <option value="hostel">Hostel</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="transport">Transportation</label>
                <select
                  id="transport"
                  name="transport"
                  value={formData.transport}
                  onChange={handleChange}
                >
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="car">Car Rental</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="budget">Budget Range (₹)</label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
              >
                <option value="">Select Budget Range</option>
                <option value="10000-25000">₹10,000 - ₹25,000</option>
                <option value="25000-50000">₹25,000 - ₹50,000</option>
                <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                <option value="100000+">₹1,00,000+</option>
              </select>
            </div>
          </div>

          <div className="form-section">
            <h4 className="section-title">Special Requests</h4>
            <div className="form-group">
              <label htmlFor="specialRequests">Additional Requirements</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="4"
                placeholder="Any special dietary requirements, accessibility needs, or other requests..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
