import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const Speakers = () => {
  const [speakers, setSpeakers] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchSpeakers();
  }, []);

  const fetchSpeakers = async () => {
    const { data } = await axios.get('http://localhost:5000/api/speakers');
    setSpeakers(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`http://localhost:5000/api/speakers/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchSpeakers();
    }
  };

  return (
    <div className="admin-speakers">
      <div className="header-actions">
        <h2>Speakers Management</h2>
        <Link to="/admin/speakers/create" className="btn-primary">Add New Speaker</Link>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Bio</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {speakers.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.bio.substring(0, 50)}...</td>
              <td>
                <Link to={`/admin/speakers/edit/${s._id}`} className="btn-edit">Edit</Link>
                <button onClick={() => handleDelete(s._id)} className="btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Speakers;
