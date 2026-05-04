import { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import './UserAuth.css'; // Reusing auth styles for card layout

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { eventId, tickets, totalPrice, eventTitle, eventType, guestCount } = location.state || {};

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!eventId) {
      navigate('/');
    }
  }, [eventId, navigate]);

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay
    setTimeout(async () => {
      try {
        const bookingData = {
          eventId,
          numberOfTickets: eventType === 'public' ? tickets : 0,
          guestCount: eventType === 'private' ? guestCount : 0,
          paymentInfo: { status: 'success' }
        };

        const { data } = await axios.post('http://localhost:5000/api/bookings', bookingData, {
          headers: { Authorization: `Bearer ${user.token}` }
        });

        navigate('/payment-success', { state: { booking: data } });
      } catch (err) {
        alert(err.response?.data?.message || 'Payment processing failed');
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="user-auth-container">
      <div className="auth-form payment-box">
        <h2>Secure Payment</h2>
        <div className="order-summary">
          <p><strong>Event:</strong> {eventTitle}</p>
          {eventType === 'public' ? (
            <p><strong>Tickets:</strong> {tickets}</p>
          ) : (
            <p><strong>Package Booking:</strong> {guestCount} Guests</p>
          )}
          <p><strong>Total Amount:</strong> ${totalPrice}</p>
        </div>
        <hr />
        <form onSubmit={handlePayment}>
          <div className="form-group">
            <label>Card Number</label>
            <input type="text" placeholder="1234 5678 9101 1121" required />
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Expiry</label>
              <input type="text" placeholder="MM/YY" required />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input type="password" placeholder="***" required />
            </div>
          </div>
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Processing Payment...' : `Pay $${totalPrice}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
