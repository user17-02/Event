import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Calendar, MapPin, Ticket, CreditCard } from 'lucide-react';
import './BookingPage.css'; // Reusing some card styles

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/bookings/mybookings', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setBookings(data);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMyBookings();
    }
  }, [user]);

  if (loading) return <div className="loading">Loading your bookings...</div>;

  return (
    <div className="my-bookings-container" style={{ padding: '150px 20px', backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="container">
        <h2 style={{ fontSize: '42px', marginBottom: '40px', textAlign: 'center' }}>My <span className="purple-span">Bookings</span></h2>
        
        {bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px' }}>
            <h3>No bookings found.</h3>
            <p>Go explore our exciting events and book your first ticket!</p>
          </div>
        ) : (
          <div className="bookings-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card" style={{ padding: '20px', margin: 0 }}>
                <img 
                  src={`http://localhost:5000/${booking.event?.image}`} 
                  alt={booking.eventTitle} 
                  style={{ height: '200px', borderRadius: '15px', marginBottom: '20px' }}
                />
                <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>{booking.eventTitle}</h3>
                
                <div className="booking-info-row" style={{ display: 'flex', gap: '10px', marginBottom: '10px', color: 'var(--subtext-gray)' }}>
                  <Calendar size={18} color="#8C0AF7" />
                  <span>{new Date(booking.event?.date).toLocaleDateString()}</span>
                </div>
                
                <div className="booking-info-row" style={{ display: 'flex', gap: '10px', marginBottom: '10px', color: 'var(--subtext-gray)' }}>
                  <MapPin size={18} color="#8C0AF7" />
                  <span>{booking.event?.location}</span>
                </div>

                <div className="booking-info-row" style={{ display: 'flex', gap: '10px', marginBottom: '10px', color: 'var(--subtext-gray)' }}>
                  <Ticket size={18} color="#8C0AF7" />
                  <span>{booking.numberOfTickets} Ticket(s)</span>
                </div>

                <div className="booking-info-row" style={{ display: 'flex', gap: '10px', marginBottom: '20px', color: 'var(--subtext-gray)' }}>
                  <CreditCard size={18} color="#8C0AF7" />
                  <span style={{ color: '#00ff00', fontWeight: 'bold' }}>Paid: ${booking.totalAmount}</span>
                </div>

                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                  Booking ID: {booking._id}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
