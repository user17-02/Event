import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const EventForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: '',
    status: 'upcoming',
    image: null,
    // New Fields
    eventType: 'public',
    price: '',
    seats: '',
    packagePrice: '',
    maxGuests: '',
    venueDetails: ''
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (id) {
      fetchEvent(id);
    }
  }, [id]);

  const fetchEvent = async (eventId) => {
    const { data } = await axios.get(`http://localhost:5000/api/events/${eventId}`);
    setFormData({
      ...data,
      date: new Date(data.date).toISOString().slice(0, 16),
      image: null,
      eventType: data.eventType || 'public',
      price: data.price || '',
      seats: data.seats || '',
      packagePrice: data.packagePrice || '',
      maxGuests: data.maxGuests || '',
      venueDetails: data.venueDetails || ''
    });
  };

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Manual validation
    if (!formData.title || !formData.description || !formData.date || !formData.location || !formData.category) {
      alert('Please fill in all common required fields');
      return;
    }

    if (formData.eventType === 'public' && (!formData.price || !formData.seats)) {
      alert('Please provide price and seats for public event');
      return;
    }

    if (formData.eventType === 'private' && (!formData.packagePrice || !formData.maxGuests)) {
      alert('Please provide package price and max guests for private event');
      return;
    }

    if (!id && !formData.image) {
      alert('Please upload a banner image');
      return;
    }
    
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === 'image') {
        if (formData[key]) {
          data.append(key, formData[key]);
        }
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      };

      if (id) {
        await axios.put(`http://localhost:5000/api/events/${id}`, data, config);
      } else {
        await axios.post('http://localhost:5000/api/events', data, config);
      }
      navigate('/admin/events');
    } catch (error) {
      console.error('Submit Error:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'An error occurred while saving the event');
    }
  };

  return (
    <div className="event-form-container">
      <h2>{id ? 'Edit Event' : 'Create Event'}</h2>
      <form onSubmit={handleSubmit} className="admin-form" noValidate>
        <div className="form-group">
          <label>Event Type</label>
          <select name="eventType" value={formData.eventType} onChange={handleChange}>
            <option value="public">Public (Ticket-based)</option>
            <option value="private">Private (Package-based)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date & Time</label>
            <input type="datetime-local" name="date" value={formData.date} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} />
          </div>
        </div>

        {formData.eventType === 'public' && (
          <div className="form-row">
            <div className="form-group">
              <label>Ticket Price</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Available Seats</label>
              <input type="number" name="seats" value={formData.seats} onChange={handleChange} />
            </div>
          </div>
        )}

        {formData.eventType === 'private' && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label>Package Price</label>
                <input type="number" name="packagePrice" value={formData.packagePrice} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Max Guests</label>
                <input type="number" name="maxGuests" value={formData.maxGuests} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label>Venue Details</label>
              <textarea name="venueDetails" value={formData.venueDetails} onChange={handleChange} />
            </div>
          </>
        )}

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Banner Image</label>
          <input type="file" name="image" onChange={handleChange} />
        </div>
        <button type="submit" className="btn-primary">Save Event</button>
      </form>
    </div>
  );
};

export default EventForm;
