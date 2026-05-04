import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Header from './common/Header';
import Footer from './common/Footer';
import './Home.css';
import { 
  ArrowUpRight, 
  Phone, 
  ChevronDown,
  Play,
  Twitter,
  Facebook,
  Youtube,
  Linkedin,
  MapPin,
  Mail,
  Sparkles,
  Target,
  Quote,
  Check,
  Mic2,
  Trophy,
  Briefcase,
  GraduationCap,
  Gift,
  Gem,
  Star,
  Cake,
  Users,
  Box,
  User,
  Calendar,
  Newspaper,
  LayoutGrid
} from 'lucide-react';

// Import local assets
import logo from '../assets/Eventsy-logo.png';
import heroImg from '../assets/Hero-1.1.webp';
import about1 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about4 from '../assets/About-4--scaled-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import member1 from '../assets/member_1-removebg-preview.png';
import corporateHero from '../assets/Corporate-Hero.webp';
import faq1 from '../assets/Faq-1-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.webp';
import faq2 from '../assets/Faq-2-rjmt7c2uu4i4jfxvfc6wredpvh3brw6c3bjdaal7xs.webp';
import faq3 from '../assets/Faq-3-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.jpg';
import faq4 from '../assets/Faq-4-rjmt7b50nagu7tz8ktsa6wm9a37yk72lr6vvt0mm40.jpg';
import project2 from '../assets/Project-2-300x200.webp';
import hero12 from '../assets/Hero-1.2.webp';
import hero24 from '../assets/hero-2.4-300x200.jpg';
import team31 from '../assets/team_31.png';
import team6 from '../assets/team_6.png';

// Service Card Images
import serviceMusic from '../assets/Hero-Music.jpg';
import serviceWedding from '../assets/hero-chain.jpeg';
import serviceBirthday from '../assets/Hero-birthday.jpg';
import servicePrivate from '../assets/Hero-1.4.webp';
import servicePlanning from '../assets/Corporate-Hero.webp';

// Recent Posts Images
import post1 from '../assets/Hero-Music-1024x691.jpg';
import post2 from '../assets/Hero-birthday-1024x655.jpg';
import post3 from '../assets/hero-chain.jpeg';

// Sponsor Logos
import sponsor1 from '../assets/new-logoipsum-254-2.png';
import sponsor2 from '../assets/logoipsum-250.png';
import sponsor3 from '../assets/logoipsum-286-1.png';
import sponsor4 from '../assets/logoipsum-237-1-1.png';
import sponsor5 from '../assets/logoipsum-216.png';
import sponsor6 from '../assets/logoipsum-212.png';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [newsEmail, setNewsEmail] = useState('');
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    helpType: '',
    phone: '',
    website: '',
    message: ''
  });

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/events');
        setEvents(data.slice(0, 3)); // Only take first 3 for Home
      } catch (err) {
        console.error('Error fetching events:', err);
      }
    };
    fetchEvents();
  }, []);

  const handleReserveClick = (eventId) => {
    if (user) {
      navigate(`/book/${eventId}`);
    } else {
      localStorage.setItem('redirectAfterLogin', `/book/${eventId}`);
      navigate('/login');
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact/subscribe', { email: newsEmail });
      alert('Subscribed successfully!');
      setNewsEmail('');
    } catch (err) {
      alert(err.response?.data?.message || 'Subscription failed.');
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      alert('Message sent successfully!');
      setFormData({ firstName: '', lastName: '', email: '', helpType: '', phone: '', website: '', message: '' });
    } catch (err) {
      alert('Failed to send message.');
    }
  };

  const services = [
    { title: "Live Shows & Concerts", icon: <Mic2 size={24} />, img: serviceMusic },
    { title: "Weddings & Engagements", icon: <Gem size={24} />, img: serviceWedding, active: true },
    { title: "Nights & Award Ceremonies", icon: <Trophy size={24} />, img: servicePrivate },
    { title: "Birthday Parties", icon: <Gift size={24} />, img: serviceBirthday },
    { title: "Corporate Events", icon: <Briefcase size={24} />, img: servicePlanning },
    { title: "Graduation & Farewell Parties", icon: <GraduationCap size={24} />, img: servicePrivate }
  ];

  const testimonialCategories = [
    { name: "Weddings & Private Events", icon: <Users size={18} /> },
    { name: "Live Shows & Concerts", icon: <Mic2 size={18} />, active: true },
    { name: "Nights & Award Ceremonies", icon: <Trophy size={18} /> },
    { name: "Birthday Parties", icon: <Cake size={18} /> },
    { name: "Corporate Events", icon: <Briefcase size={18} /> }
  ];

  const projects = [
    { title: "Luxury Wedding of Ayesha & Omar – Los Angeles", img: about1, wide: false },
    { title: "Themed Birthday Bash for Sophia – Miami", img: about3, wide: true },
    { title: "New Year’s Eve Party", img: hero24, wide: false },
    { title: "Private Luxury Dining Experience", img: about4, wide: true },
    { title: "Corporate Success Party", img: corporateHero, wide: false },
    { title: "Friends Reunion Party", img: hero12, wide: false }
  ];

  return (
    <div className="home-container">
      <Header activePage="home" />

      {/* Pixel Perfect Hero Section */}
      <section className="pixel-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.5), rgba(3, 7, 28, 0.8)), url(${heroImg})` }}>
        <div className="container hero-flex">
          <div className="hero-left">
            <div className="welcome-badge">
              <span className="bird-icon">🕊️</span>
              Welcome to Eventsy
            </div>
            <h1 className="hero-title">
              Making Every Occasion
              <span className="purple-text">Unforgettable</span>
            </h1>
            <p className="hero-description">
              From high-profile corporate summits to intimate luxury weddings, we bring your vision to life with precision, creativity, and seamless execution. Discover the art of exceptional event planning tailored to your unique needs.
            </p>
            <div className="hero-actions-group">
              <button className="explore-more-pill">
                Explore More
                <div className="white-arrow-circle">
                  <ArrowUpRight size={18} color="#8C0AF7" />
                </div>
              </button>
              <div className="phone-info-block">
                <div className="purple-icon-circle">
                  <Phone size={20} color="white" />
                </div>
                <div className="phone-text">
                  <span className="phone-label">Phone Number</span>
                  <span className="phone-number">+1 202-555-0125</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="video-btn-final">
              <div className="hand-drawn-arrow-v3">
                <svg width="120" height="80" viewBox="0 0 120 80">
                  <path d="M10,40 C20,30 40,25 50,45 C60,65 40,75 30,65 C20,55 35,45 60,40 C85,35 105,45 110,50" 
                    stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <path d="M100,42 L112,52 L102,58" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className="circle-container">
                <div className="outer-thin-border"></div>
                <div className="rotating-text-v3">
                  <svg viewBox="0 0 100 100">
                    <path id="circlePathFinal" d="M 50, 50 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                    <text fill="#8C0AF7" fontSize="6.5" fontWeight="700">
                      <textPath href="#circlePathFinal">
                        WATCH MORE UNFORGETTABLE EVENTS WITH ONE CLICK • WATCH MORE UNFORGETTABLE EVENTS WITH ONE CLICK • 
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="inner-thin-border"></div>
                <div className="purple-main-ring">
                  <div className="play-button-outer">
                    <div className="play-button-inner-glow">
                      <Play size={28} color="white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Quick Services */}
      <section className="quick-services">
        <div className="container">
          <div className="services-grid-images">
            <div className="service-img-card" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.9)), url(${serviceMusic})` }}>
              <h3>Concerts & Music Shows</h3>
            </div>
            <div className="service-img-card" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.9)), url(${serviceWedding})` }}>
              <h3>Wedding Event Solutions</h3>
            </div>
            <div className="service-img-card" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.9)), url(${serviceBirthday})` }}>
              <h3>Birthday & Anniversary Parties</h3>
            </div>
            <div className="service-img-card" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.9)), url(${servicePrivate})` }}>
              <h3>Private Parties & Social Gatherings</h3>
            </div>
            <div className="service-img-card" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.9)), url(${servicePlanning})` }}>
              <h3>Event Planning & Coordination</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Pixel Perfect About Section */}
      <section className="pixel-about">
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
                <p>Meticulous logistics management and strategic conceptualization to ensure your event objectives are met with precision.</p>
              </div>
              <div className="about-feat-card">
                <div className="feat-icon-ring">
                  <Gift size={28} color="white" />
                </div>
                <h3>Bespoke Experiences</h3>
                <p>Customized event solutions designed to reflect your personal style or corporate identity with unparalleled sophistication.</p>
              </div>
            </div>

            <button className="read-more-btn-pill">
              Read More
              <div className="white-arrow-circle-small">
                <ArrowUpRight size={16} color="#8C0AF7" />
              </div>
            </button>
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

      {/* Stats Section */}
      <section className="pixel-stats">
        <div className="container">
          <div className="stats-pill-container">
            <div className="stat-block">
              <h3>2,000+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-block">
              <h3>2,100+</h3>
              <p>Events Completed</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-block">
              <h3>15+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-block">
              <h3>99%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="pixel-services-main">
        <div className="container">
          <div className="services-header-split">
            <div className="serv-head-left">
              <div className="about-badge">
                <Briefcase size={16} className="purple-bird" /> Services
              </div>
              <h2 className="serv-main-title">
                Magical moments, <span className="purple-span">every time!</span>
              </h2>
            </div>
            <div className="serv-head-right">
              <button className="view-all-pill" onClick={() => navigate('/services')}>
                View All
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={16} color="#8C0AF7" />
                </div>
              </button>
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
                  <p>Elevate your experience with our professional {s.title.toLowerCase()} services, managed by industry experts.</p>
                  <button className={`serv-more-btn-glass ${s.active ? 'active' : ''}`} onClick={() => navigate('/service-details')}>
                    Explore Service
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT PROJECTS SECTION */}
      <section className="pixel-projects">
        <div className="container">
          <div className="projects-header-split">
            <div className="proj-head-left">
              <div className="about-badge">
                <Box size={16} className="purple-bird" /> Our Projects
              </div>
              <h2 className="proj-main-title">
                Where Vision Meets <span className="purple-span">Execution</span>
              </h2>
            </div>
            <div className="proj-head-right">
              <button className="view-all-pill-new" onClick={() => navigate('/projects')}>
                View All Projects
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={18} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>

          <div className="projects-v2-grid">
            {projects.map((p, i) => (
              <div key={i} className={`project-v2-card ${p.wide ? 'wide' : ''}`} style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0), rgba(3, 7, 28, 0.9)), url(${p.img})` }}>
                <div className="proj-content-v2">
                  <span className="proj-date">September 19, 2025</span>
                  <h3>{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="pixel-events">
        <div className="container">
          <div className="events-header-block">
            <div className="about-badge">
              <span className="purple-bird">🕊️</span> Events
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="events-main-title">
                Exciting <span className="purple-span">events</span> happening near you
              </h2>
              {user && user.isAdmin && (
                <Link to="/admin/events/create" className="explore-more-pill" style={{ padding: '10px 25px' }}>
                  Add New Event
                </Link>
              )}
            </div>
          </div>

          <div className="events-pill-list">
            {events.length > 0 ? events.map((event, idx) => {
              const date = new Date(event.date);
              return (
                <div key={idx} className="event-pill-card">
                  <div className="event-date-box">
                    <strong>{date.getDate()}</strong>
                    <span>{date.toLocaleString('default', { month: 'short' })}</span>
                  </div>
                  <div className="event-thumbnail">
                    <img src={`http://localhost:5000/${event.image}`} alt={event.title} />
                  </div>
                  <div className="event-details-main">
                    <h3>{event.title}</h3>
                    <p>{event.description.substring(0, 80)}...</p>
                  </div>
                  <div className="event-location-info">
                    <div className="loc-row">
                      <MapPin size={18} color="#8C0AF7" />
                      <span>{event.location}</span>
                    </div>
                    <span className="time-sub">{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="event-cta-block">
                    <button className="ticket-pill-btn" onClick={() => handleReserveClick(event._id)}>
                      Reserve Ticket
                      <div className="white-arrow-circle-xs">
                        <ArrowUpRight size={14} color="#8C0AF7" />
                      </div>
                    </button>
                  </div>
                </div>
              );
            }) : (
              <p>No upcoming events found.</p>
            )}
          </div>

          <div className="see-more-events-wrap">
            <button className="see-more-large-pill" onClick={() => navigate('/events')}>
              Discover All Events
              <ArrowUpRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="pixel-upcoming">
        <div className="container">
          <div className="upcoming-header">
            <div className="upcoming-header-left">
              <div className="about-badge">
                <span className="purple-bird">🕊️</span> Upcoming Global Summit
              </div>
              <h2 className="upcoming-title">
                Global Innovation
                <span className="purple-title-text">Technology Summit 2025</span>
              </h2>
              <p className="upcoming-desc">
                Prepare for the year's most anticipated corporate gathering. A three-day immersive experience featuring industry titans and groundbreaking insights.
              </p>
            </div>
            <div className="upcoming-header-right">
              <button className="event-details-pill" onClick={() => navigate('/events-details')}>
                Events Details
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={16} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>

          <div className="countdown-banner-exact">
             <div className="countdown-overlay-content">
                <p className="cd-title">Countdown is finished!</p>
                <p className="cd-desc">Our highly anticipated global technology summit is just around the corner. Stay tuned as we prepare to host industry leaders, innovative workshops, and groundbreaking networking opportunities designed to shape the future of tech.</p>
             </div>
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT PRICING SECTION */}
      <section className="pricing">
        <div className="container">
          <div className="section-header-exact">
            <div className="about-badge">
              <Sparkles size={16} className="purple-bird" /> Our Packages
            </div>
            <h2 className="pricing-main-title">
              Flexible <span className="purple-span">Pricing</span> for Every Event
            </h2>
          </div>
          <div className="pricing-grid-v2">
            {[
              { 
                title: "Silver", 
                price: "300", 
                icon: <Box size={40} />, 
                img: serviceMusic,
                features: ["Basic venue decoration", "Guest welcome assistance", "Standard sound system", "1 event coordinator", "Standard sound system"]
              },
              { 
                title: "Gold", 
                price: "700", 
                icon: <Trophy size={40} />, 
                img: serviceWedding,
                features: ["Basic venue decoration", "Guest welcome assistance", "Standard sound system", "1 event coordinator", "Standard sound system"]
              },
              { 
                title: "Platinum", 
                price: "1500", 
                icon: <Gem size={40} />, 
                img: serviceBirthday,
                features: ["Basic venue decoration", "Guest welcome assistance", "Standard sound system", "1 event coordinator", "Standard sound system"]
              }
            ].map((p, i) => (
              <div key={i} className="pricing-v2-card">
                <div className="pricing-v2-top" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.7)), url(${p.img})` }}>
                  <div className="pricing-v2-icon">{p.icon}</div>
                  <h3>{p.title} Package</h3>
                  <p className="pricing-v2-mini-desc">Our {p.title.toLowerCase()} tier offers comprehensive support for mid-sized gatherings and corporate functions.</p>
                </div>
                <div className="pricing-v2-bottom">
                  <p className="price-v2-main">
                    <span className="price-purple">${p.price}/</span>
                    <span className="price-white">per events</span>
                  </p>
                  <ul className="pricing-v2-features">
                    {p.features.map((feat, idx) => (
                      <li key={idx}><Check size={18} className="check-purple" /> {feat}</li>
                    ))}
                  </ul>
                  <button className="book-event-v2-btn" onClick={() => navigate('/pricing')}>
                    Book Your Event
                    <div className="white-arrow-circle-small">
                      <ArrowUpRight size={16} color="#8C0AF7" />
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="pixel-testimonials">
        <div className="container testimonial-layout">
          <div className="testimonial-side-nav">
            <div className="about-badge">
              <LayoutGrid size={16} className="purple-bird" /> Testimonial
            </div>
            <h2 className="testimonial-header-title">
              What Our <span className="purple-span">Clients Say</span>
            </h2>
            <div className="testimonial-cat-list">
              {testimonialCategories.map((cat, i) => (
                <div key={i} className={`testimonial-cat-pill ${cat.active ? 'active' : ''}`}>
                  {cat.icon}
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-card-main">
            <div className="quote-badge-purple">
               <Quote fill="white" size={32} />
            </div>
            <div className="testi-content-inner">
               <div className="testi-avatar-box">
                  <img src={member1} alt="Avatar" />
               </div>
               <h3>Ayesha Rahman</h3>
               <p className="testi-meta-sub">Birthday Event, Texas</p>
               <div className="testi-stars">
                  <Star size={18} fill="#8C0AF7" color="#8C0AF7" />
                  <Star size={18} fill="#8C0AF7" color="#8C0AF7" />
                  <Star size={18} fill="#8C0AF7" color="#8C0AF7" />
                  <Star size={18} fill="#8C0AF7" color="#8C0AF7" />
                  <Star size={18} fill="#8C0AF7" color="#8C0AF7" />
               </div>
               <p className="testi-text-desc">
                  "The attention to detail provided by the Eventsy team was absolutely phenomenal. They took our complex corporate requirements and turned them into a seamless, high-impact reality that surpassed all our expectations."
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT FAQ SECTION */}
      <section className="pixel-faq">
        <div className="container">
          <div className="faq-header-split">
            <div className="faq-head-left">
              <h2 className="faq-main-title">
                Frequently Asked <span className="purple-span">Questions</span>
              </h2>
            </div>
            <div className="faq-head-right">
              <button className="view-all-pill-new">
                See More
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={18} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>

          <div className="faq-content-layout">
            <div className="faq-visual-collage">
              <div className="collage-column">
                <img src={faq4} alt="Event" className="collage-img small" />
                <img src={faq1} alt="Event" className="collage-img large" />
              </div>
              <div className="collage-column">
                <img src={faq2} alt="Event" className="collage-img large" />
                <img src={faq3} alt="Event" className="collage-img small" />
              </div>
            </div>

            <div className="faq-accordion-side">
              {[
                "What is the typical lead time for planning a major event?",
                "Do you provide on-site coordination for international venues?",
                "How do you handle last-minute technical requirements?",
                "Can you assist with speaker procurement and talent management?",
                "What safety and security protocols do you implement for events?"
              ].map((q, i) => (
                <div key={i} className="faq-pill-item">
                  <span>{q}?</span>
                  <ChevronDown size={20} className="purple-chevron" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT SPONSORS SECTION */}
      <section className="pixel-sponsors" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.85), rgba(3, 7, 28, 0.85)), url(${about4})` }}>
        <div className="container sponsors-content">
          <div className="about-badge centered-badge">
            <Target size={16} className="purple-bird" /> Our Sponsors
          </div>
          <h2 className="sponsors-title">
            Partners in our <span className="purple-span">journey!</span>
          </h2>

          <div className="sponsors-logos-rows">
            <div className="sponsors-row scroll-left">
              <img src={sponsor6} alt="Sponsor" />
              <img src={sponsor5} alt="Sponsor" />
              <img src={sponsor4} alt="Sponsor" />
              <img src={sponsor3} alt="Sponsor" />
              <img src={sponsor2} alt="Sponsor" />
              <img src={sponsor1} alt="Sponsor" />
              {/* Duplicate for infinite loop */}
              <img src={sponsor6} alt="Sponsor" />
              <img src={sponsor5} alt="Sponsor" />
              <img src={sponsor4} alt="Sponsor" />
              <img src={sponsor3} alt="Sponsor" />
              <img src={sponsor2} alt="Sponsor" />
              <img src={sponsor1} alt="Sponsor" />
            </div>
            <div className="sponsors-row scroll-right">
              <img src={sponsor1} alt="Sponsor" />
              <img src={sponsor2} alt="Sponsor" />
              <img src={sponsor3} alt="Sponsor" />
              <img src={sponsor4} alt="Sponsor" />
              <img src={sponsor5} alt="Sponsor" />
              <img src={sponsor6} alt="Sponsor" />
              {/* Duplicate for infinite loop */}
              <img src={sponsor1} alt="Sponsor" />
              <img src={sponsor2} alt="Sponsor" />
              <img src={sponsor3} alt="Sponsor" />
              <img src={sponsor4} alt="Sponsor" />
              <img src={sponsor5} alt="Sponsor" />
              <img src={sponsor6} alt="Sponsor" />
            </div>
          </div>

          <div className="sponsor-cta-wrap">
            <button className="become-sponsor-btn">
              Become a Sponsor
              <div className="white-arrow-circle-small">
                <ArrowUpRight size={16} color="#8C0AF7" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT TEAM SECTION */}
      <section className="pixel-team" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.92), rgba(3, 7, 28, 0.92)), url(${hero12})` }}>
        <div className="container">
          <div className="team-header-split">
            <div className="team-head-left">
              <div className="about-badge">
                <Users size={16} className="purple-bird" /> Our Team
              </div>
              <h2 className="team-main-title">
                The pros behind your <span className="purple-span">perfect event</span>
              </h2>
            </div>
            <div className="team-head-right">
              <button className="view-all-pill" onClick={() => navigate('/team')}>
                Meet the Team
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={16} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>

          <div className="team-v2-grid">
            {[
              { 
                name: "Olivia Martinez", 
                role: "Founder & CEO", 
                img: about1,
                desc: "Leads the overall vision and strategy of the agency. Oversees planning, execution, and client satisfaction for all events."
              },
              { 
                name: "Ethan Bennett", 
                role: "Managing Director", 
                img: team31,
                desc: "Leads the overall vision and strategy of the agency. Oversees planning, execution, and client satisfaction for all events."
              },
              { 
                name: "Sophia Collins", 
                role: "Lead Event Planner", 
                img: team6,
                desc: "Leads the overall vision and strategy of the agency. Oversees planning, execution, and client satisfaction for all events."
              },
              { 
                name: "James Parker", 
                role: "Client Relationship Manager", 
                img: member1,
                desc: "Leads the overall vision and strategy of the agency. Oversees planning, execution, and client satisfaction for all events."
              }
            ].map((m, i) => (
              <div key={i} className="team-v2-card">
                <div className="team-img-v2-container">
                   <div className="team-purple-circle"></div>
                   <img src={m.img} alt={m.name} className="team-v2-avatar" />
                </div>
                <div className="team-v2-info">
                  <h3>{m.name}</h3>
                  <p className="team-v2-role">{m.role}</p>
                  <p className="team-v2-desc">{m.desc}</p>
                  <div className="team-v2-socials">
                    <Facebook size={18} />
                    <Twitter size={18} />
                    <Youtube size={18} />
                    <Linkedin size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT BLOG SECTION */}
      <section className="pixel-blog">
        <div className="container">
          <div className="blog-header-split">
            <div className="blog-head-left">
              <div className="about-badge">
                <Newspaper size={16} className="purple-bird" /> Blog & News
              </div>
              <h2 className="blog-main-title">
                <span className="purple-span">Moments</span> that Matter
              </h2>
            </div>
            <div className="blog-head-right">
              <button className="view-all-pill" onClick={() => navigate('/blog')}>
                Explore Stories
                <div className="white-arrow-circle-small">
                  <ArrowUpRight size={16} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>

          <div className="blog-v2-grid">
            {[
              {
                img: post1,
                title: "Why Hiring an Event...",
                excerpt: "Breaks the myth that event planners are an extra cost. Explains how professional planners negotiate..."
              },
              {
                img: post2,
                title: "Creative Birthday Party Themes...",
                excerpt: "Lists unique birthday themes for kids (e.g., jungle safari, superhero academy), teens (neon glow party,..."
              },
              {
                img: post3,
                title: "How to Choose the...",
                excerpt: "A checklist-style guide to help clients find the right venue based on event type, guest..."
              }
            ].map((post, i) => (
              <div key={i} className="blog-v2-card">
                <div className="blog-v2-img-wrap">
                  <img src={post.img} alt={post.title} />
                </div>
                <div className="blog-v2-meta">
                  <div className="meta-item">
                    <User size={16} />
                    <span>azizul</span>
                  </div>
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>September 7, 2025</span>
                  </div>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button className="blog-read-more" onClick={() => navigate('/single-post')}>
                  Read More <ArrowUpRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT BOOKING/CONTACT SECTION */}
      <section className="pixel-contact-booking" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.9), rgba(3, 7, 28, 0.9)), url(${about3})` }}>
        <div className="container">
          <div className="contact-booking-layout">
            {/* Left Side: Text & Map */}
            <div className="cb-left">
               <div className="expert-badge">
                  <Mic2 size={16} />
                  <span>Talk to Our Event Experts</span>
               </div>
               <h2 className="cb-title">
                  Let’s Make Your Event
                  <span className="purple-title-text">Unforgettable</span>
               </h2>
               <p className="cb-description">
                  Our team of experts is ready to help you plan and execute your next big occasion. Contact us today for a free consultation and let's start building your dream event.
               </p>
               <button className="contact-us-btn-pill" onClick={() => navigate('/contact')}>
                  Contact Us
                  <div className="white-arrow-circle-small">
                    <ArrowUpRight size={18} color="#8C0AF7" />
                  </div>
               </button>

               <div className="google-map-embed">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423056448!2d-0.12173162337617473!3d51.503324071811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2suk!4v1709123456789!5m2!1sen!2suk" 
                    width="100%" 
                    height="320" 
                    style={{ border: 0, borderRadius: '30px' }} 
                    allowFullScreen="" 
                    loading="lazy"
                  ></iframe>
               </div>
            </div>

            {/* Right Side: Form */}
            <div className="cb-right">
               <div className="form-container-glass">
                  <h3 className="form-header">Your Dream Event <span className="purple-span">Starts</span> Here</h3>
                  <p className="form-subtext">Fill out the form below to get in touch with our experts</p>
                  
                  <form className="booking-ui-form" onSubmit={handleContactSubmit}>
                     <div className="form-row-2">
                        <input type="text" placeholder="First Name" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} required />
                        <input type="text" placeholder="Last Name" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} required />
                     </div>
                     <div className="form-row-2">
                        <input type="email" placeholder="Add email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                        <select value={formData.helpType} onChange={(e) => setFormData({...formData, helpType: e.target.value})} required>
                           <option value="" disabled>How can we help you?</option>
                           <option value="Event Planning">Event Planning</option>
                           <option value="Catering">Catering</option>
                           <option value="Decoration">Decoration</option>
                        </select>
                     </div>
                     <div className="form-row-2">
                        <input type="text" placeholder="Phone Number" className="active-field" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                        <input type="text" placeholder="https://eventsy.com" value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} />
                     </div>
                     <textarea placeholder="Message" rows="6" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required></textarea>
                     <button type="submit" className="send-msg-btn">
                        Send Message
                        <ArrowUpRight size={20} />
                     </button>
                  </form>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* PIXEL PERFECT NEWSLETTER SECTION */}
      <section className="pixel-newsletter">
        <div className="container">
          <div className="newsletter-pill-box">
             <div className="newsletter-text">
                <h2>Subscribe To Our Event Updates</h2>
                <p>Stay updated with the latest events, offers & exclusive behind-the-scenes stories from our team.</p>
             </div>
             <div className="newsletter-form">
                <form className="input-wrap" onSubmit={handleSubscribe}>
                   <input type="email" placeholder="Email" value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)} required />
                   <button type="submit" className="send-icon-btn">
                      <ArrowUpRight size={20} />
                   </button>
                </form>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
