import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import './Services.css';
import { 
  ArrowUpRight, 
  Mic2, 
  Trophy, 
  Briefcase, 
  GraduationCap, 
  Gem, 
  Gift, 
  ChevronRight 
} from 'lucide-react';

// Service Card Images
import serviceMusic from '../assets/Hero-Music.jpg';
import serviceWedding from '../assets/hero-chain.jpeg';
import serviceBirthday from '../assets/Hero-birthday.jpg';
import servicePrivate from '../assets/Hero-1.4.webp';
import servicePlanning from '../assets/Corporate-Hero.webp';
import hero13 from '../assets/Hero-1.3.webp';

const Services = () => {
  const navigate = useNavigate();
  const services = [
    { title: "Live Shows & Concerts", icon: <Mic2 size={24} />, img: serviceMusic },
    { title: "Weddings & Engagements", icon: <Gem size={24} />, img: serviceWedding, active: true },
    { title: "Nights & Award Ceremonies", icon: <Trophy size={24} />, img: servicePrivate },
    { title: "Birthday Parties", icon: <Gift size={24} />, img: serviceBirthday },
    { title: "Corporate Events", icon: <Briefcase size={24} />, img: servicePlanning },
    { title: "Graduation & Farewell Parties", icon: <GraduationCap size={24} />, img: servicePrivate }
  ];

  return (
    <div className="home-container">
      <Header activePage="services" />

      {/* Hero Breadcrumb Header */}
      <section className="pixel-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.8)), url(${hero13})`, minHeight: '60vh', padding: '180px 0 100px', justifyContent: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="hero-title" style={{ fontSize: '72px' }}>Services</h1>
          <div className="breadcrumb-pill">
             <Link to="/">Home</Link>
             <ChevronRight size={16} />
             <span className="current">Services</span>
          </div>
        </div>
      </section>

      {/* Main Services Grid Section */}
      <section className="pixel-services-main" style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="services-header-split">
            <div className="serv-head-left">
              <div className="about-badge">
                <Briefcase size={16} className="purple-bird" /> Services
              </div>
              <h2 className="serv-main-title">
                What we can <span className="purple-span">do for you!</span>
              </h2>
            </div>
          </div>

          <div className="services-v2-grid">
            {services.map((s, i) => (
              <div key={i} className="service-v2-card" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.4), rgba(3, 7, 28, 0.8)), url(${s.img})` }}>
                <div className="serv-icon-overlay">
                  <div className={`serv-icon-circle ${s.active ? 'active' : ''}`}>
                    {s.icon}
                  </div>
                </div>
                <div className="serv-content-v2">
                  <h3>{s.title}</h3>
                  <p>Experience world-class coordination and management for your next major event.</p>
                  <button className={`serv-more-btn-glass ${s.active ? 'active' : ''}`} onClick={() => navigate('/service-details')}>
                    See More
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restoring "Experience" and "Why Us" sections if they were in original services page */}
      <section className="pixel-about" style={{ background: '#0B011E', padding: '100px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
           <h2 style={{ fontSize: '48px', marginBottom: '30px' }}>Exceeding Your <span className="purple-span">Expectations</span></h2>
           <p style={{ maxWidth: '800px', margin: '0 auto 50px', fontSize: '18px' }}>We provide high-quality services that ensure every detail of your event is handled with care and precision.</p>
           <Link to="/contact" className="read-more-btn-pill" style={{ margin: '0 auto', textDecoration: 'none' }}>
              Get a Free Quote
              <div className="white-arrow-circle-small"><ArrowUpRight size={16} color="#8C0AF7" /></div>
           </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
