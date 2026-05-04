import { useLocation, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './BookingPage.css';

const PaymentSuccess = () => {
  const location = useLocation();
  const { booking } = location.state || {};

  return (
    <div className="booking-page">
      <div className="booking-card success-card" style={{ textAlign: 'center' }}>
        <div className="success-icon">
          <CheckCircle size={80} color="#8C0AF7" />
        </div>
        <h2>Payment Successful!</h2>
        <p className="success-msg">Your tickets for <strong>{booking?.eventTitle}</strong> have been reserved.</p>
        
        <div className="booking-details-box">
          <p><strong>Booking ID:</strong> {booking?._id}</p>
          <p><strong>Transaction ID:</strong> {booking?.paymentResult?.id}</p>
          <p><strong>Tickets:</strong> {booking?.numberOfTickets}</p>
          <p><strong>Total Paid:</strong> ${booking?.totalAmount}</p>
        </div>

        <Link to="/" className="confirm-btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
