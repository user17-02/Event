import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './ServiceDetails.css';
import { 
  ArrowUpRight, 
  Check, 
  ChevronRight 
} from 'lucide-react';

// Import local assets
import corporateHero from '../assets/Corporate-Hero.webp';
import serviceWedding from '../assets/hero-chain.jpeg';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';

const ServiceDetails = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="service-details-container">
      <Header activePage="services" />

      {/* Hero Section */}
      <section className="service-hero-v3" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.8), rgba(3, 7, 28, 0.8)), url(${corporateHero})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="hero-title-v3" style={{ fontSize: '72px', color: 'white' }}>Services Details</h1>
          <div className="breadcrumb-v3" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <ArrowUpRight size={18} />
            <span style={{ color: '#8C0AF7' }}>Services Details</span>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="service-details-main" style={{ padding: '120px 0' }}>
        <div className="container details-layout-v4">
          <aside className="details-sidebar-v4">
            <div className="sidebar-widget-v4 price-box-v4" style={{ background: '#11102E', padding: '40px', borderRadius: '30px', textAlign: 'center' }}>
              <span className="price-v4" style={{ fontSize: '48px', fontWeight: 'bold', color: '#8C0AF7' }}>$300</span>
              <span className="per-event-v4">/per event</span>
            </div>

            <div className="sidebar-cta-card-v4" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.6), rgba(3, 7, 28, 0.6)), url(${about3})`, marginTop: '30px', padding: '40px', borderRadius: '30px', height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3>Let's Make Your Event Unforgettable</h3>
              <button onClick={() => navigate('/contact')} style={{ background: 'white', color: '#8C0AF7', padding: '10px 20px', borderRadius: '100px', border: 'none', fontWeight: 'bold', width: 'fit-content', marginTop: '20px' }}>Contact Us</button>
            </div>
          </aside>

          <div className="details-content-v4">
            <h2 className="main-title-v4" style={{ fontSize: '48px', marginBottom: '30px' }}>Weddings & Engagements</h2>
            <div className="featured-img-v4" style={{ marginBottom: '40px' }}>
              <img src={serviceWedding} alt="Wedding" style={{ width: '100%', borderRadius: '30px' }} />
            </div>
            <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
              We provide comprehensive wedding and engagement planning services, from venue selection and floral arrangements to catering and entertainment. Our goal is to make your special day as stress-free and magical as possible.
            </p>
            
            <h2 style={{ fontSize: '32px', margin: '40px 0 20px' }}>What You Get</h2>
            <div className="features-grid-v4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={20} color="#8C0AF7" /> <span>End-to-End Coordination</span></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={20} color="#8C0AF7" /> <span>Venue & Vendor Management</span></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={20} color="#8C0AF7" /> <span>Bespoke Theme Design</span></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={20} color="#8C0AF7" /> <span>On-site Event Supervision</span></div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetails;
