import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './Events.css';
import { 
  ArrowUpRight, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Youtube, 
  Linkedin,
  ChevronDown,
  ChevronRight,
  Clock,
  Calendar,
  Sparkles,
  Briefcase,
  Users,
  Send,
  Mic2,
  Quote
} from 'lucide-react';

// Import local assets
import logo from '../assets/Eventsy-logo.png';
import heroImg from '../assets/Hero-1.1.webp';
import hero12 from '../assets/Hero-1.2.webp';
import faq1 from '../assets/Faq-1-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.webp';
import faq2 from '../assets/Faq-2-rjmt7c2uu4i4jfxvfc6wredpvh3brw6c3bjdaal7xs.webp';
import faq3 from '../assets/Faq-3-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.jpg';
import faq4 from '../assets/Faq-4-rjmt7b50nagu7tz8ktsa6wm9a37yk72lr6vvt0mm40.jpg';
import post1 from '../assets/Hero-Music-1024x691.jpg';
import post2 from '../assets/Hero-birthday-1024x655.jpg';
import post3 from '../assets/hero-chain.jpeg';

const Events = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleReserveClick = (eventId) => {
    if (user) {
      navigate(`/book/${eventId}`);
    } else {
      localStorage.setItem('redirectAfterLogin', `/book/${eventId}`);
      navigate('/login');
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/events');
        setEvents(data);
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="events-page-container">
      <Header activePage="events" />

      {/* Hero Section */}
      <section className="events-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})` }}>
        <div className="container">
          <div className="events-hero-content">
            <h1>Events</h1>
            <div className="breadcrumb-v3">
              <Link to="/" className="crumb-item">Home</Link>
              <ChevronRight size={16} className="crumb-arrow" />
              <span className="crumb-item active">Events</span>
            </div>
          </div>
        </div>
      </section>

      {/* Events List Section */}
      <section className="events-list-section-v3">
        <div className="container">
          <div className="events-section-header-v3">
            <div className="header-left-v3">
              <div className="events-badge-v3">
                <Mic2 size={16} color="white" fill="#8C0AF7" />
                <span>Events</span>
              </div>
              <h2 className="events-main-title-v3">
                Exciting <span className="purple-text">events</span> happening near you
              </h2>
            </div>
            <div className="header-right-v3">
              {user && user.isAdmin && (
                <Link to="/admin/events/create" className="see-more-top-btn-v3" style={{ marginRight: '10px' }}>
                  Add New Event
                </Link>
              )}
              <button className="see-more-top-btn-v3">
                See More <ArrowUpRight size={18} />
              </button>
            </div>
          </div>

          <div className="events-pill-list-v3">
            {loading ? (
              <p>Loading events...</p>
            ) : events.length === 0 ? (
              <p>No events found.</p>
            ) : (
              events.map((event, i) => {
                const date = new Date(event.date);
                return (
                  <div key={i} className="event-pill-row-v3">
                    <div className="event-date-pill-v3">
                      <span className="date-val-v3">{date.getDate()}</span>
                      <span className="date-lab-v3">{date.toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div className="event-img-pill-v3">
                      <img src={`http://localhost:5000/${event.image}`} alt={event.title} />
                    </div>
                    <div className="event-info-pill-v3">
                      <h3 className="event-title-pill-v3">{event.title}</h3>
                      <p className="event-desc-pill-v3">{event.description.substring(0, 100)}...</p>
                    </div>
                    <div className="event-meta-pill-v3">
                      <div className="meta-loc-v3">
                        <MapPin size={18} color="#8C0AF7" />
                        <span>{event.location}</span>
                      </div>
                      <span className="meta-time-v3">{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="event-cta-pill-v3">
                      <button className="pill-ticket-btn-v3" onClick={() => handleReserveClick(event._id)}>
                        Ticket
                        <div className="arrow-white-circle-v3">
                          <ArrowUpRight size={14} color="#8C0AF7" />
                        </div>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Banner Section */}
      <section className="upcoming-event-banner">
        <div className="container">
          <div className="upcoming-banner-pill" style={{ backgroundImage: `linear-gradient(rgba(140, 10, 247, 0.9), rgba(140, 10, 247, 0.9)), url(${hero12})` }}>
            <div className="banner-left">
              <div className="banner-badge">
                <Sparkles size={16} />
                <span>Upcoming Event</span>
              </div>
              <h2>New Horizons Business Launch Event</h2>
              <p>Experience the future of innovation at our upcoming business launch.</p>
            </div>
            <div className="banner-right">
              <button className="banner-details-btn">
                Events Details
                <div className="white-circle-small">
                   <ArrowUpRight size={16} color="#8C0AF7" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="pixel-faq-v3">
        <div className="container">
          <div className="faq-header-split-v3">
            <h2 className="faq-title-v3">
              Frequently Asked <span className="purple-text">Questions</span>
            </h2>
          </div>

          <div className="faq-content-layout-v3">
            <div className="faq-visual-collage-v3">
              <div className="collage-column-v3">
                <img src={faq4} alt="Event" className="collage-img-v3 small-v3" />
                <img src={faq1} alt="Event" className="collage-img-v3 large-v3" />
              </div>
              <div className="collage-column-v3">
                <img src={faq2} alt="Event" className="collage-img-v3 large-v3" />
                <img src={faq3} alt="Event" className="collage-img-v3 small-v3" />
              </div>
            </div>

            <div className="faq-accordion-v3">
              {["How do I register?", "Can I bring a guest?", "Is there a dress code?"].map((q, i) => (
                <div key={i} className="faq-pill-v3">
                  <span>{q}</span>
                  <ChevronDown size={20} className="purple-icon-v3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;
