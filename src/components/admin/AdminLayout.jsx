import { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import './Admin.css'; // Will create this later

const AdminLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user || !user.isAdmin) {
    navigate('/admin/login');
    return null;
  }

  return (
    <div className="admin-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>Eventsy Admin</h3>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/events">Events</Link>
          <Link to="/admin/speakers">Speakers</Link>
          <Link to="/admin/bookings">Bookings</Link>
          <Link to="/admin/messages">Messages</Link>
          <Link to="/admin/subscribers">Subscribers</Link>
          <button onClick={logout} className="logout-btn">Logout</button>
        </nav>
      </aside>
      <main className="main-content">
        <header className="top-bar">
          <span>Welcome, {user.name}</span>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
