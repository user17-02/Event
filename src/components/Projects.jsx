import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './Projects.css';
import { 
  ArrowUpRight, 
  ChevronRight,
  Quote,
  Star,
  Users,
  Mic
} from 'lucide-react';

// Import local assets
import heroImg from '../assets/Hero-1.1.webp';
import about1 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about4 from '../assets/About-4--scaled-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import corporateHero from '../assets/Corporate-Hero.webp';
import hero12 from '../assets/Hero-1.2.webp';
import hero24 from '../assets/hero-2.4-300x200.jpg';
import testimonialBg from '../assets/Hero-birthday.jpg';
import clientImg from '../assets/team_6.png';

const Projects = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const projectList = [
    { title: "Luxury Wedding of Ayesha & Omar – Los Angeles", date: "Sep 19, 2025", img: about1 },
    { title: "Themed Birthday Bash for Sophia – Miami", date: "Oct 12, 2025", img: about3 },
    { title: "New Year’s Eve Party", date: "Dec 31, 2025", img: hero24 },
    { title: "Private Luxury Dining Experience", date: "Jan 15, 2026", img: about4 },
    { title: "Corporate Success Party", date: "Feb 20, 2026", img: corporateHero },
    { title: "Friends Reunion Party", date: "Mar 05, 2026", img: hero12 }
  ];

  return (
    <div className="projects-page-container">
      <Header activePage="projects" />

      <section className="projects-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '72px', color: 'white' }}>Our Projects</h1>
          <div className="breadcrumb" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={16} />
            <span style={{ color: '#8C0AF7' }}>Projects</span>
          </div>
        </div>
      </section>

      <section className="projects-grid-section" style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="projects-v3-grid-main">
            {projectList.map((p, i) => (
              <div key={i} className="project-card-v3" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0), rgba(3, 7, 28, 0.9)), url(${p.img})` }}>
                <div className="proj-v3-content">
                  <span className="proj-v3-date">{p.date}</span>
                  <h3 className="proj-v3-title">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section-v3" style={{ padding: '120px 0', background: '#0B011E' }}>
        <div className="container testimonial-split-container">
          <div className="testimonial-left-content">
            <h2 className="testimonial-title-v3">What Our <span className="purple-text">Clients Say</span></h2>
            <p style={{ margin: '30px 0', fontSize: '18px' }}>We deliver excellence across all event types, from private parties to corporate summits.</p>
          </div>
          <div className="testimonial-right-visual">
            <div className="testimonial-card-floating" style={{ background: '#11102E', padding: '40px', borderRadius: '30px', border: '1px solid rgba(140, 10, 247, 0.2)' }}>
                <div className="client-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
                  <div className="client-img-wrapper"><img src={clientImg} alt="Client" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 style={{ margin: 0 }}>Michael Thompson</h3>
                    <p style={{ margin: 0, color: '#8C0AF7' }}>Corporate Event, New York</p>
                  </div>
                </div>
                <p className="testimonial-text-v3">"Working with Eventsy was the best decision for our annual corporate summit. They managed everything with incredible precision."</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
