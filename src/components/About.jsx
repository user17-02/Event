import React from 'react';
import { Link } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import './About.css';
import { 
  ArrowUpRight, 
  Target, 
  Gift, 
  Check, 
  Briefcase, 
  Users, 
  LayoutGrid, 
  Quote, 
  Star, 
  Mic2, 
  Box, 
  Trophy, 
  Cake, 
  Gem, 
  GraduationCap 
} from 'lucide-react';

// Import local assets
import about1 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about4 from '../assets/About-4--scaled-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import heroImg from '../assets/Hero-1.1.webp';
import member1 from '../assets/member_1-removebg-preview.png';
import team31 from '../assets/team_31.png';
import team6 from '../assets/team_6.png';

const About = () => {
  return (
    <div className="about-page-container">
      <Header activePage="about" />

      {/* About Hero Section */}
      <section className="about-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})`, padding: '180px 0 100px' }}>
        <div className="container">
          <div className="about-hero-content" style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '72px', color: 'white' }}>About Us</h1>
            <div className="breadcrumb" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'rgba(255,255,255,0.7)' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <span style={{ color: '#8C0AF7' }}>About Us</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content (Restored) */}
      <section className="pixel-about" style={{ padding: '120px 0' }}>
        <div className="container about-layout">
          <div className="about-content">
            <div className="about-badge">
              <span className="purple-bird">🕊️</span> About us
            </div>
            <h2 className="about-title">
              Crafting Every Moment
              <span className="purple-title-text">With Excellence</span>
            </h2>
            <p className="about-desc">
              With over 15 years of industry leadership, Eventsy has established itself as a premier partner for global brands and private clients alike. We believe that every event is a story waiting to be told, and we are here to ensure it's told perfectly.
            </p>
            
            <div className="about-cards-grid">
              <div className="about-feat-card">
                <div className="feat-icon-ring">
                  <Target size={28} color="white" />
                </div>
                <h3>Strategic Planning</h3>
                <p>Meticulous logistics management and strategic conceptualization to ensure your event objectives are met.</p>
              </div>
              <div className="about-feat-card">
                <div className="feat-icon-ring">
                  <Gift size={28} color="white" />
                </div>
                <h3>Bespoke Experiences</h3>
                <p>Customized event solutions designed to reflect your personal style or corporate identity.</p>
              </div>
            </div>
          </div>

          <div className="about-visuals">
             <div className="circle-img-group">
                <div className="circle-img large-circle">
                   <img src={about1} alt="Team Working" />
                </div>
                <div className="circle-img top-right-circle">
                   <img src={about3} alt="Event Party" />
                </div>
                <div className="circle-img bottom-right-circle">
                   <img src={about4} alt="Event Dining" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Restored) */}
      <section className="pixel-stats">
        <div className="container">
          <div className="stats-pill-container">
            <div className="stat-block"><h3>2,000+</h3><p>Happy Clients</p></div>
            <div className="stat-divider"></div>
            <div className="stat-block"><h3>2,100+</h3><p>Events Completed</p></div>
            <div className="stat-divider"></div>
            <div className="stat-block"><h3>15+</h3><p>Years of Experience</p></div>
            <div className="stat-divider"></div>
            <div className="stat-block"><h3>99%</h3><p>Satisfaction Rate</p></div>
          </div>
        </div>
      </section>

      {/* Team Section (Restored) */}
      <section className="pixel-team" style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="team-header-split">
            <div className="team-head-left">
              <div className="about-badge"><Users size={16} className="purple-bird" /> Our Team</div>
              <h2 className="team-main-title">The pros behind your <span className="purple-span">perfect event</span></h2>
            </div>
          </div>
          <div className="team-v2-grid">
            {[
              { name: "Olivia Martinez", role: "Founder & CEO", img: about1 },
              { name: "Ethan Bennett", role: "Managing Director", img: team31 },
              { name: "Sophia Collins", role: "Lead Event Planner", img: team6 },
              { name: "James Parker", role: "Manager", img: member1 }
            ].map((m, i) => (
              <div key={i} className="team-v2-card">
                <div className="team-img-v2-container">
                   <div className="team-purple-circle"></div>
                   <img src={m.img} alt={m.name} className="team-v2-avatar" />
                </div>
                <div className="team-v2-info">
                  <h3>{m.name}</h3>
                  <p className="team-v2-role">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
