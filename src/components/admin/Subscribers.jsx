import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Subscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchSubscribers = async () => {
      const { data } = await axios.get('http://localhost:5000/api/contact/subscribers', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setSubscribers(data);
    };
    fetchSubscribers();
  }, [user.token]);

  return (
    <div className="admin-subscribers">
      <h2>Newsletter Subscribers</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Subscribed Date</th>
          </tr>
        </thead>
        <tbody>
          {subscribers.map((s) => (
            <tr key={s._id}>
              <td>{s.email}</td>
              <td>{new Date(s.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Subscribers;
