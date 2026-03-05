import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Destinations from './components/Destinations';
import Itinerary from './components/Itinerary';
import Login from './components/Login';
import Signup from './components/Signup';
import EnhancedBooking from './components/EnhancedBooking';
import Confirmation from './components/Confirmation';
import Payment from './components/Payment';
import ConfirmedBooking from './components/ConfirmedBooking';
import Cancellation from './components/Cancellation';
import { TravelProvider, useTravel } from './context/TravelContext';

const Navigation = () => {
  const { user, isAuthenticated, logout } = useTravel();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">भारत यात्रा</span>
          <span className="logo-subtitle">Incredible India</span>
        </Link>
        <div className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/destinations" className="nav-link">Monuments & Museums</Link>
          <Link to="/itinerary" className="nav-link">Itinerary</Link>
          {isAuthenticated ? (
            <>
              <span className="nav-user">Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link signup-link">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <TravelProvider>
      <Router>
        <div className="App">
          <Navigation />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/itinerary" element={<Itinerary />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/booking" element={<EnhancedBooking />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/confirmed-booking" element={<ConfirmedBooking />} />
              <Route path="/cancellation" element={<Cancellation />} />
            </Routes>
          </main>
        </div>
      </Router>
    </TravelProvider>
  );
}

export default App;
