import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const SpeakerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    twitter: '',
    linkedin: '',
    facebook: '',
    image: null,
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (id) {
      fetchSpeaker(id);
    }
  }, [id]);

  const fetchSpeaker = async (speakerId) => {
    const { data } = await axios.get(`http://localhost:5000/api/speakers/${speakerId}`);
    if (data) {
      setFormData({
        name: data.name,
        bio: data.bio,
        twitter: data.socialLinks?.twitter || '',
        linkedin: data.socialLinks?.linkedin || '',
        facebook: data.socialLinks?.facebook || '',
        image: null,
      });
    }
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
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      if (id) {
        await axios.put(`http://localhost:5000/api/speakers/${id}`, data, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${user.token}`,
          },
        });
      } else {
        await axios.post('http://localhost:5000/api/speakers', data, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${user.token}`,
          },
        });
      }
      navigate('/admin/speakers');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="event-form-container">
      <h2>{id ? 'Edit Speaker' : 'Add Speaker'}</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Bio</label>
          <textarea name="bio" value={formData.bio} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Twitter</label>
            <input type="text" name="twitter" value={formData.twitter} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>LinkedIn</label>
            <input type="text" name="linkedin" value={formData.linkedin} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label>Facebook</label>
          <input type="text" name="facebook" value={formData.facebook} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Profile Image</label>
          <input type="file" name="image" onChange={handleChange} required={!id} />
        </div>
        <button type="submit" className="btn-primary">Save Speaker</button>
      </form>
    </div>
  );
};

export default SpeakerForm;
