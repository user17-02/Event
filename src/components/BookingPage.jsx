import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import './BookingPage.css';

const BookingPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState(1);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/events/${id}`);
      setEvent(data);
    };
    fetchEvent();
  }, [id]);

  const handleProceedToPayment = () => {
    if (!event) return;
    navigate('/payment', { 
      state: { 
        eventId: id, 
        tickets: event.eventType === 'public' ? tickets : 0,
        guestCount: event.eventType === 'private' ? event.maxGuests : 0,
        totalPrice: event.eventType === 'public' ? event.price * tickets : event.packagePrice,
        eventTitle: event.title,
        eventType: event.eventType
      } 
    });
  };

  if (!event) return <div className="loading">Loading...</div>;

  return (
    <div className="booking-page">
      <div className="booking-card">
        <img src={`http://localhost:5000/${event.image}`} alt={event.title} />
        <h2>{event?.title}</h2>
        <p className="event-meta">{event?.date ? new Date(event.date).toLocaleDateString() : ''} | {event?.location}</p>
        
        <div className="event-type-badge" style={{ display: 'inline-block', background: '#8C0AF7', color: 'white', padding: '5px 15px', borderRadius: '20px', marginBottom: '20px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '12px' }}>
          {event?.eventType} Event
        </div>

        {event?.eventType === 'public' ? (
          <>
            <p className="price">Price per ticket: ${event?.price}</p>
            <div className="ticket-selector">
              <label>Number of Tickets:</label>
              <input 
                type="number" 
                min="1" 
                max={event?.seats || 1} 
                value={tickets} 
                onChange={(e) => setTickets(parseInt(e.target.value))} 
              />
              <span className="available">({event?.seats || 0} seats available)</span>
            </div>
            <div className="total">
              <h3>Total Price: ${(event?.price || 0) * tickets}</h3>
            </div>
          </>
        ) : (
          <>
            <p className="price">Package Price: ${event?.packagePrice}</p>
            <div className="package-details" style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '15px', marginBottom: '20px' }}>
               <p style={{ margin: '0 0 10px', color: 'white' }}><strong>Max Guests:</strong> {event?.maxGuests}</p>
               <p style={{ margin: 0, color: 'white' }}><strong>Venue:</strong> {event?.venueDetails}</p>
            </div>
            <div className="total">
              <h3>Total Amount: ${event?.packagePrice}</h3>
            </div>
          </>
        )}

        <button onClick={handleProceedToPayment} className="confirm-btn">Proceed to Payment</button>
      </div>
    </div>
  );
};

export default BookingPage;
