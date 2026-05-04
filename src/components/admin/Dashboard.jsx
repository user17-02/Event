import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Dashboard = () => {
  const [stats, setStats] = useState({
    events: 0,
    messages: 0,
    users: 0,
    subscribers: 0,
  });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/stats', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    if (user && user.token) {
      fetchStats();
    }
  }, [user]);

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Events</h3>
          <p>{stats.events}</p>
        </div>
        <div className="stat-card">
          <h3>Total Messages</h3>
          <p>{stats.messages}</p>
        </div>
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.users}</p>
        </div>
        <div className="stat-card">
          <h3>Newsletter Subs</h3>
          <p>{stats.subscribers}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
