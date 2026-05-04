import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './EventsDetails.css';
import { 
  ArrowUpRight, 
  Clock, 
  Calendar, 
  Sparkles, 
  MapPin 
} from 'lucide-react';

// Import local assets
import hero12 from '../assets/Hero-1.2.webp';
import hero24 from '../assets/hero-2.4-300x200.jpg';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';

const EventsDetails = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="events-details-container">
      <Header activePage="events" />

      {/* Hero Section */}
      <section className="events-hero-v3" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.8), rgba(3, 7, 28, 0.8)), url(${hero12})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="hero-title-v3" style={{ fontSize: '72px', color: 'white' }}>Events Details</h1>
          <div className="breadcrumb-v3" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <ArrowUpRight size={18} />
            <span style={{ color: '#8C0AF7' }}>Events Details</span>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="events-details-main" style={{ padding: '120px 0' }}>
        <div className="container details-layout-v4">
          <aside className="details-sidebar-v4">
            <div className="sidebar-widget-v4 event-info-box-v4" style={{ background: '#11102E', padding: '40px', borderRadius: '30px' }}>
              <h3 style={{ marginBottom: '30px' }}>Events Details</h3>
              <div className="info-list-v4">
                <div className="info-item-v4" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <Calendar size={20} color="#8C0AF7" />
                  <div><p style={{ margin: 0, fontWeight: 'bold' }}>Event Date</p><span>01 Jan 2026</span></div>
                </div>
                <div className="info-item-v4" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <Sparkles size={20} color="#8C0AF7" />
                  <div><p style={{ margin: 0, fontWeight: 'bold' }}>Event Title</p><span>Midnight Magic 2026</span></div>
                </div>
                <div className="info-item-v4" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <Clock size={20} color="#8C0AF7" />
                  <div><p style={{ margin: 0, fontWeight: 'bold' }}>Duration</p><span>06:00 Hours</span></div>
                </div>
                <div className="info-item-v4" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <MapPin size={20} color="#8C0AF7" />
                  <div><p style={{ margin: 0, fontWeight: 'bold' }}>Location</p><span>New York, USA</span></div>
                </div>
              </div>
              <button className="book-ticket-btn-v4" style={{ width: '100%', padding: '15px', background: '#8C0AF7', border: 'none', color: 'white', borderRadius: '10px', marginTop: '20px', fontWeight: 'bold' }}>Book Your Ticket</button>
            </div>

            <div className="sidebar-cta-card-v4" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.6), rgba(3, 7, 28, 0.6)), url(${about3})`, marginTop: '30px', padding: '40px', borderRadius: '30px', height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3>Let's Make Your Event Unforgettable</h3>
              <button onClick={() => navigate('/contact')} style={{ background: 'white', color: '#8C0AF7', padding: '10px 20px', borderRadius: '100px', border: 'none', fontWeight: 'bold', width: 'fit-content', marginTop: '20px' }}>Contact Us</button>
            </div>
          </aside>

          <div className="details-content-v4">
            <h2 className="main-title-v4" style={{ fontSize: '48px', marginBottom: '30px' }}>New Year’s Eve Grand Celebration</h2>
            <div className="featured-img-v4" style={{ marginBottom: '40px' }}>
              <img src={hero24} alt="Event" style={{ width: '100%', borderRadius: '30px' }} />
            </div>
            <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
              Celebrate the arrival of the new year in unparalleled style at our Grand Celebration. This exclusive event features live performances, a gourmet multi-course dinner, and a spectacular countdown to midnight.
            </p>
            <p style={{ fontSize: '18px', lineHeight: '1.8', marginTop: '20px' }}>
              Our team has meticulously planned every detail to ensure a night of elegance and excitement. From the breathtaking venue decor to the curated entertainment lineup, every element is designed to create a truly unforgettable experience.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventsDetails;
