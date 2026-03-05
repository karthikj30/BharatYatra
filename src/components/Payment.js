import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTravel } from '../context/TravelContext';
import './Payment.css';

const Payment = () => {
  const { updateBooking } = useTravel();
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = location.state || {};

  const [paymentData, setPaymentData] = useState({
    method: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    upiId: '',
    netbankingBank: '',
    walletProvider: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: '💳',
      description: 'Visa, Mastercard, RuPay'
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: '📱',
      description: 'Google Pay, PhonePe, Paytm'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      description: 'All major banks'
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: '💰',
      description: 'Paytm, Mobikwik, Freecharge'
    }
  ];

  const banks = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Kotak Mahindra Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank'
  ];

  const walletProviders = [
    'Paytm',
    'Mobikwik',
    'Freecharge',
    'JioMoney',
    'Airtel Money'
  ];

  const handleInputChange = (field, value) => {
    setPaymentData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const validateForm = () => {
    if (paymentData.method === 'card') {
      if (!paymentData.cardNumber || paymentData.cardNumber.replace(/\s/g, '').length < 16) {
        setError('Please enter a valid card number');
        return false;
      }
      if (!paymentData.expiryDate || paymentData.expiryDate.length < 5) {
        setError('Please enter a valid expiry date');
        return false;
      }
      if (!paymentData.cvv || paymentData.cvv.length < 3) {
        setError('Please enter a valid CVV');
        return false;
      }
      if (!paymentData.cardholderName) {
        setError('Please enter cardholder name');
        return false;
      }
    } else if (paymentData.method === 'upi') {
      if (!paymentData.upiId) {
        setError('Please enter UPI ID');
        return false;
      }
    } else if (paymentData.method === 'netbanking') {
      if (!paymentData.netbankingBank) {
        setError('Please select a bank');
        return false;
      }
    } else if (paymentData.method === 'wallet') {
      if (!paymentData.walletProvider) {
        setError('Please select a wallet provider');
        return false;
      }
    }
    return true;
  };

  const handlePayment = async () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Update booking with payment details
      const updatedBooking = {
        ...booking,
        payment: {
          method: paymentData.method,
          status: 'completed',
          transactionId: 'TXN' + Date.now(),
          paymentDate: new Date().toISOString()
        },
        status: 'confirmed'
      };

      updateBooking(updatedBooking);
      navigate('/confirmed-booking', { state: { booking: updatedBooking } });
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!booking) {
    return (
      <div className="payment-container">
        <div className="error-state">
          <h2>No booking found</h2>
          <p>Please complete a booking to proceed with payment.</p>
          <button onClick={() => navigate('/destinations')} className="cta-button">
            Browse Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h1 className="page-title">
          <span className="hindi-text">भुगतान</span>
          <span className="english-text">Payment</span>
        </h1>
      </div>

      <div className="payment-content">
        <div className="payment-main">
          <div className="payment-methods">
            <h2>Select Payment Method</h2>
            <div className="methods-grid">
              {paymentMethods.map(method => (
                <div
                  key={method.id}
                  className={`method-card ${paymentData.method === method.id ? 'selected' : ''}`}
                  onClick={() => handleInputChange('method', method.id)}
                >
                  <input
                    type="radio"
                    id={method.id}
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentData.method === method.id}
                    onChange={() => handleInputChange('method', method.id)}
                    className="method-radio"
                  />
                  <label htmlFor={method.id} className="method-content">
                    <div className="method-icon">{method.icon}</div>
                    <div className="method-info">
                      <h3>{method.name}</h3>
                      <p>{method.description}</p>
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="payment-form">
            <h2>Payment Details</h2>
            
            {paymentData.method === 'card' && (
              <div className="card-form">
                <div className="form-group">
                  <label>Card Number *</label>
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    className="form-input"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date *</label>
                    <input
                      type="text"
                      value={paymentData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', formatExpiryDate(e.target.value))}
                      placeholder="MM/YY"
                      maxLength="5"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV *</label>
                    <input
                      type="text"
                      value={paymentData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                      placeholder="123"
                      maxLength="4"
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Cardholder Name *</label>
                  <input
                    type="text"
                    value={paymentData.cardholderName}
                    onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                    placeholder="Enter cardholder name"
                    className="form-input"
                  />
                </div>
              </div>
            )}

            {paymentData.method === 'upi' && (
              <div className="upi-form">
                <div className="form-group">
                  <label>UPI ID *</label>
                  <input
                    type="text"
                    value={paymentData.upiId}
                    onChange={(e) => handleInputChange('upiId', e.target.value)}
                    placeholder="yourname@paytm"
                    className="form-input"
                  />
                </div>
                <p className="form-note">You will be redirected to your UPI app to complete the payment</p>
              </div>
            )}

            {paymentData.method === 'netbanking' && (
              <div className="netbanking-form">
                <div className="form-group">
                  <label>Select Bank *</label>
                  <select
                    value={paymentData.netbankingBank}
                    onChange={(e) => handleInputChange('netbankingBank', e.target.value)}
                    className="form-input"
                  >
                    <option value="">Choose your bank</option>
                    {banks.map(bank => (
                      <option key={bank} value={bank}>{bank}</option>
                    ))}
                  </select>
                </div>
                <p className="form-note">You will be redirected to your bank's website to complete the payment</p>
              </div>
            )}

            {paymentData.method === 'wallet' && (
              <div className="wallet-form">
                <div className="form-group">
                  <label>Select Wallet *</label>
                  <select
                    value={paymentData.walletProvider}
                    onChange={(e) => handleInputChange('walletProvider', e.target.value)}
                    className="form-input"
                  >
                    <option value="">Choose your wallet</option>
                    {walletProviders.map(wallet => (
                      <option key={wallet} value={wallet}>{wallet}</option>
                    ))}
                  </select>
                </div>
                <p className="form-note">You will be redirected to your wallet app to complete the payment</p>
              </div>
            )}

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}

            <div className="security-info">
              <div className="security-icon">🔒</div>
              <div className="security-text">
                <h4>Secure Payment</h4>
                <p>Your payment information is encrypted and secure. We do not store your card details.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-sidebar">
          <div className="booking-summary">
            <h3>Booking Summary</h3>
            <div className="summary-item">
              <span>Destination</span>
              <span>{booking.destination.name}</span>
            </div>
            <div className="summary-item">
              <span>Visitors</span>
              <span>{booking.visitors.length}</span>
            </div>
            <div className="summary-item">
              <span>Visit Date</span>
              <span>{new Date(booking.visitDate).toLocaleDateString()}</span>
            </div>
            <div className="summary-item">
              <span>Time Slot</span>
              <span>{booking.timeSlot}</span>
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
                          <span>{addOnNames[addOnId]}</span>
                          <span>₹{addOnPrices[addOnId]}</span>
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

          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="pay-button"
          >
            {isProcessing ? (
              <>
                <div className="spinner"></div>
                Processing Payment...
              </>
            ) : (
              <>
                <span className="pay-icon">💳</span>
                Pay ₹{booking.totalAmount}
              </>
            )}
          </button>

          <div className="payment-terms">
            <h4>Payment Terms:</h4>
            <ul>
              <li>All transactions are secure and encrypted</li>
              <li>Refunds processed within 5-7 business days</li>
              <li>Booking confirmation sent via email</li>
              <li>24/7 customer support available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
