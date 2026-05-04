import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowUpRight, Menu, X } from 'lucide-react';
import AuthContext from '../../context/AuthContext';
import logo from '../../assets/Organzaa.png';

const Header = ({ activePage }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header-pill">
      <div className="header-inner">
        <div className="logo-section">
          <Link to="/">
            <img src={logo} alt="Eventsy" />
          </Link>
        </div>
        <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        <nav className={`navbar ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/" className={`nav-item ${activePage === 'home' ? 'active' : ''}`}>Home</Link></li>
            <li className="nav-item-has-children">
              <Link to="/services" className={`nav-item ${activePage === 'services' ? 'active' : ''}`}>Services <ChevronDown size={14} /></Link>
              <ul className="sub-menu">
                <li><Link to="/service-details">Service Details</Link></li>
              </ul>
            </li>
            <li><Link to="/projects" className={`nav-item ${activePage === 'projects' ? 'active' : ''}`}>Projects</Link></li>
            <li className="nav-item-has-children">
              <Link to="/events" className={`nav-item ${activePage === 'events' ? 'active' : ''}`}>Events <ChevronDown size={14} /></Link>
              <ul className="sub-menu">
                <li><Link to="/events-details">Events Details</Link></li>
              </ul>
            </li>
            <li className="nav-item-has-children">
              <a href="#" className="nav-item" onClick={(e) => { e.preventDefault(); }}>Pages <ChevronDown size={14} /></a>
              <ul className="sub-menu">
                <li><Link to="/team">Our Team</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/single-post">Single Post</Link></li>
              </ul>
            </li>
            <li><Link to="/about" className={`nav-item ${activePage === 'about' ? 'active' : ''}`}>About Us</Link></li>
            <li><Link to="/contact" className={`nav-item ${activePage === 'contact' ? 'active' : ''}`}>Contact Us</Link></li>
            {user ? (
              <>
                <li><Link to="/my-bookings" className={`nav-item ${activePage === 'my-bookings' ? 'active' : ''}`}>My Bookings</Link></li>
                <li><button onClick={logout} className="nav-item logout-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button></li>
              </>
            ) : (
              <li><Link to="/login" className="nav-item">Login</Link></li>
            )}
          </ul>
        </nav>
        <div className="header-cta-wrapper">
          <button className="get-in-touch-btn" onClick={() => navigate('/contact')}>
            Get in Touch
            <div className="arrow-circle">
              <ArrowUpRight size={18} color="#8C0AF7" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
