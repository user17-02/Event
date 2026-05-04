import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await axios.get('http://localhost:5000/api/contact', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setMessages(data);
    };
    fetchMessages();
  }, [user.token]);

  return (
    <div className="admin-messages">
      <h2>Contact Messages</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Help Type</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((m) => (
            <tr key={m._id}>
              <td>{m.firstName} {m.lastName}</td>
              <td>{m.email}</td>
              <td>{m.helpType}</td>
              <td>{m.message}</td>
              <td>{new Date(m.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Messages;
