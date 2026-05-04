import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/bookings', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        fetchBookings();
      } catch (error) {
        alert('Failed to delete booking');
      }
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user.token]);

  return (
    <div className="admin-bookings">
      <h2>All Bookings</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Event</th>
            <th>Type</th>
            <th>Qty / Guests</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b._id}>
              <td>
                {b.user?.name} <br />
                <small>{b.user?.email}</small>
              </td>
              <td>{b.eventTitle}</td>
              <td>{b.bookingType}</td>
              <td>{b.bookingType === 'ticket' ? `${b.numberOfTickets} Tickets` : `${b.guestCount} Guests`}</td>
              <td>${b.totalAmount}</td>
              <td>
                <span className={`status-badge ${b.paymentStatus}`}>
                  {b.paymentStatus}
                </span>
              </td>
              <td>{new Date(b.createdAt).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDelete(b._id)} className="btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Bookings;
