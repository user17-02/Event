import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import './Contact.css';
import { 
  ArrowUpRight, 
  Phone, 
  Mail, 
  MapPin, 
  Mic2,
  ChevronRight
} from 'lucide-react';

// Import local assets
import hero13 from '../assets/Hero-1.3.webp';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    helpType: '',
    phone: '',
    website: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('Message sent successfully!');
      setFormData({ firstName: '', lastName: '', email: '', helpType: '', phone: '', website: '', message: '' });
    } catch (err) {
      setStatus('Failed to send message.');
    }
  };

  return (
    <div className="home-container">
      <Header activePage="contact" />

      {/* Hero Breadcrumb */}
      <section className="pixel-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.8)), url(${hero13})`, minHeight: '60vh', padding: '180px 0 100px', justifyContent: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="hero-title" style={{ fontSize: '72px', color: 'white' }}>Contact Us</h1>
          <div className="breadcrumb-pill" style={{ display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center', color: 'white' }}>
             <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
             <ChevronRight size={16} />
             <span style={{ color: '#8C0AF7' }}>Contact Us</span>
          </div>
        </div>
      </section>

      {/* Contact Info Grid (Restored) */}
      <section className="contact-info-grid-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="contact-info-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            <div className="info-card-v2" style={{ textAlign: 'center', background: '#11102E', padding: '40px', borderRadius: '30px' }}>
              <div className="purple-circle-icon-large" style={{ width: '80px', height: '80px', background: '#8C0AF7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <Phone size={32} color="white" />
              </div>
              <h3>Phone Number</h3>
              <p>+1 0109-1812-347</p>
            </div>
            <div className="info-card-v2" style={{ textAlign: 'center', background: '#11102E', padding: '40px', borderRadius: '30px' }}>
              <div className="purple-circle-icon-large" style={{ width: '80px', height: '80px', background: '#8C0AF7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <Mail size={32} color="white" />
              </div>
              <h3>Email Address</h3>
              <p>contact@eventsy.com</p>
            </div>
            <div className="info-card-v2" style={{ textAlign: 'center', background: '#11102E', padding: '40px', borderRadius: '30px' }}>
              <div className="purple-circle-icon-large" style={{ width: '80px', height: '80px', background: '#8C0AF7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <MapPin size={32} color="white" />
              </div>
              <h3>Office Address</h3>
              <p>12/7 New Town, 245x Town</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="pixel-contact-booking" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.9), rgba(3, 7, 28, 0.9)), url(${about3})`, padding: '120px 0' }}>
        <div className="container">
          <div className="contact-booking-layout">
            <div className="cb-left">
               <div className="expert-badge"><Mic2 size={16} /> <span>Talk to Our Event Experts</span></div>
               <h2 className="cb-title" style={{ fontSize: '64px' }}>Let’s Make Your Event <span className="purple-title-text">Unforgettable</span></h2>
               <p className="cb-description">Have a question or ready to start planning? Our team is here to help.</p>
               <div className="google-map-embed">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423056448!2d-0.12173162337617473!3d51.503324071811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2suk!4v1709123456789!5m2!1sen!2suk" width="100%" height="320" style={{ border: 0, borderRadius: '30px' }} allowFullScreen="" loading="lazy"></iframe>
               </div>
            </div>

            <div className="cb-right">
               <div className="form-container-glass">
                  <h3 className="form-header">Your Dream Event <span className="purple-span">Starts</span> Here</h3>
                  <form className="booking-ui-form" onSubmit={handleSubmit}>
                     {status && <p style={{ color: '#8C0AF7', textAlign: 'center' }}>{status}</p>}
                     <div className="form-row-2">
                        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                     </div>
                     <div className="form-row-2">
                        <input type="email" name="email" placeholder="Add email" value={formData.email} onChange={handleChange} required />
                        <select name="helpType" value={formData.helpType} onChange={handleChange} required>
                           <option value="" disabled>How can we help?</option>
                           <option value="Event Planning">Event Planning</option>
                           <option value="Catering">Catering</option>
                        </select>
                     </div>
                     <textarea name="message" placeholder="Message" rows="6" value={formData.message} onChange={handleChange} required></textarea>
                     <button type="submit" className="send-msg-btn">Send Message <ArrowUpRight size={20} /></button>
                  </form>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
