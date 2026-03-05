import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import './Itinerary.css';

const Itinerary = () => {
  const { itinerary, selectedDestinations, removeFromItinerary, updateItineraryItem } = useTravel();
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (item) => {
    setEditingItem(item.id);
    setEditForm({
      startDate: item.startDate,
      endDate: item.endDate,
      activities: item.activities.join(', '),
      notes: item.notes
    });
  };

  const handleSave = () => {
    if (editingItem) {
      const activities = editForm.activities.split(',').map(activity => activity.trim()).filter(activity => activity);
      updateItineraryItem(editingItem, {
        startDate: editForm.startDate,
        endDate: editForm.endDate,
        activities,
        notes: editForm.notes
      });
      setEditingItem(null);
      setEditForm({});
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setEditForm({});
  };

  const handleRemove = (destinationId) => {
    if (window.confirm('Are you sure you want to remove this destination from your itinerary?')) {
      removeFromItinerary(destinationId);
    }
  };

  const calculateTotalDays = () => {
    return itinerary.reduce((total, item) => {
      if (item.startDate && item.endDate) {
        const start = new Date(item.startDate);
        const end = new Date(item.endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        return total + days;
      }
      return total;
    }, 0);
  };

  const calculateEstimatedCost = () => {
    return itinerary.reduce((total, item) => {
      const priceRange = item.destination.price;
      const minPrice = parseInt(priceRange.split(' - ')[0].replace('₹', '').replace(',', ''));
      const maxPrice = parseInt(priceRange.split(' - ')[1].replace('₹', '').replace(',', ''));
      const avgPrice = (minPrice + maxPrice) / 2;
      return total + avgPrice;
    }, 0);
  };

  return (
    <div className="itinerary-container">
      <div className="itinerary-header">
        <h1 className="page-title">
          <span className="hindi-text">यात्रा योजना</span>
          <span className="english-text">Travel Itinerary</span>
        </h1>
      </div>

      {selectedDestinations.length === 0 ? (
        <div className="empty-itinerary">
          <div className="empty-icon">🗺️</div>
          <h3>Your itinerary is empty</h3>
          <p>Start by adding destinations from the Destinations page</p>
          <a href="/destinations" className="cta-button primary">
            Explore Destinations
          </a>
        </div>
      ) : (
        <>
          <div className="itinerary-summary">
            <div className="summary-card">
              <div className="summary-icon">📍</div>
              <div className="summary-content">
                <div className="summary-number">{selectedDestinations.length}</div>
                <div className="summary-label">Destinations</div>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">📅</div>
              <div className="summary-content">
                <div className="summary-number">{calculateTotalDays()}</div>
                <div className="summary-label">Total Days</div>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">💰</div>
              <div className="summary-content">
                <div className="summary-number">₹{calculateEstimatedCost().toLocaleString()}</div>
                <div className="summary-label">Est. Budget</div>
              </div>
            </div>
          </div>

          <div className="itinerary-list">
            {itinerary.map((item, index) => (
              <div key={item.id} className="itinerary-item">
                <div className="item-header">
                  <div className="item-number">{index + 1}</div>
                  <div className="item-info">
                    <h3 className="destination-name">{item.destination.name}</h3>
                    <p className="destination-hindi">{item.destination.hindiName}</p>
                    <p className="destination-description">{item.destination.description}</p>
                  </div>
                  <div className="item-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="action-btn remove-btn"
                      onClick={() => handleRemove(item.destination.id)}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>

                {editingItem === item.id ? (
                  <div className="edit-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Start Date</label>
                        <input
                          type="date"
                          value={editForm.startDate}
                          onChange={(e) => setEditForm(prev => ({ ...prev, startDate: e.target.value }))}
                        />
                      </div>
                      <div className="form-group">
                        <label>End Date</label>
                        <input
                          type="date"
                          value={editForm.endDate}
                          onChange={(e) => setEditForm(prev => ({ ...prev, endDate: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Activities (comma separated)</label>
                      <input
                        type="text"
                        value={editForm.activities}
                        onChange={(e) => setEditForm(prev => ({ ...prev, activities: e.target.value }))}
                        placeholder="e.g., Visit Taj Mahal, Explore local markets, Try street food"
                      />
                    </div>
                    <div className="form-group">
                      <label>Notes</label>
                      <textarea
                        value={editForm.notes}
                        onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Any special notes or requirements..."
                        rows="3"
                      />
                    </div>
                    <div className="form-actions">
                      <button className="save-btn" onClick={handleSave}>
                        Save Changes
                      </button>
                      <button className="cancel-btn" onClick={handleCancel}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="item-details">
                    <div className="detail-row">
                      <div className="detail-item">
                        <span className="detail-label">Duration:</span>
                        <span className="detail-value">{item.destination.duration}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Best Time:</span>
                        <span className="detail-value">{item.destination.bestTime}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Price Range:</span>
                        <span className="detail-value">{item.destination.price}</span>
                      </div>
                    </div>
                    
                    {item.startDate && item.endDate && (
                      <div className="detail-row">
                        <div className="detail-item">
                          <span className="detail-label">Travel Dates:</span>
                          <span className="detail-value">
                            {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    )}

                    {item.activities.length > 0 && (
                      <div className="activities-section">
                        <h4>Planned Activities:</h4>
                        <div className="activities-list">
                          {item.activities.map((activity, idx) => (
                            <span key={idx} className="activity-tag">
                              {activity}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.notes && (
                      <div className="notes-section">
                        <h4>Notes:</h4>
                        <p className="notes-text">{item.notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="itinerary-actions">
            <button className="action-button primary">
              📋 Generate PDF Itinerary
            </button>
            <button className="action-button secondary">
              📧 Share Itinerary
            </button>
            <button className="action-button tertiary">
              💾 Save as Template
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Itinerary;
