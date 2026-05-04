import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './Pricing.css';
import { 
  ArrowUpRight, 
  Check, 
  Star, 
  Quote, 
  Users, 
  Mic2, 
  Trophy, 
  Cake, 
  Briefcase, 
  LayoutGrid, 
  Sparkles, 
  Banknote, 
  Medal, 
  Crown,
  ChevronDown
} from 'lucide-react';

// Import local assets
import heroImg from '../assets/Hero-1.3.webp';
import serviceMusic from '../assets/Hero-Music.jpg';
import serviceWedding from '../assets/hero-chain.jpeg';
import serviceBirthday from '../assets/Hero-birthday.jpg';
import member1 from '../assets/member_1-removebg-preview.png';
import faq1 from '../assets/Faq-1-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.webp';
import faq2 from '../assets/Faq-2-rjmt7c2uu4i4jfxvfc6wredpvh3brw6c3bjdaal7xs.webp';
import faq3 from '../assets/Faq-3-rjmt7b50nafpananwofd4oy8iebk0f48k7w7r3ko0w.jpg';
import faq4 from '../assets/Faq-4-rjmt7b50nagu7tz8ktsa6wm9a37yk72lr6vvt0mm40.jpg';

const Pricing = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const pricingPlans = [
    { title: "Silver", price: "300", icon: <Banknote size={48} color="#8C0AF7" />, img: serviceMusic, features: ["Basic venue decoration", "Guest welcome assistance", "Standard sound system", "1 event coordinator", "On-site support"] },
    { title: "Gold", price: "700", icon: <Medal size={48} color="#8C0AF7" />, img: serviceWedding, features: ["Advanced decoration", "Professional MC", "Premium sound system", "2 event coordinators", "Catering management"] },
    { title: "Platinum", price: "1500", icon: <Crown size={48} color="#8C0AF7" />, img: serviceBirthday, features: ["Luxury bespoke theme", "Full AV production", "Dedicated concierge", "Lead planner + team", "VIP guest handling"] }
  ];

  const testimonialCategories = [
    { name: "Weddings & Private Events", icon: <Users size={18} /> },
    { name: "Live Shows & Concerts", icon: <Mic2 size={18} />, active: true },
    { name: "Nights & Award Ceremonies", icon: <Trophy size={18} /> },
    { name: "Birthday Parties", icon: <Cake size={18} /> },
    { name: "Corporate Events", icon: <Briefcase size={18} /> }
  ];

  return (
    <div className="pricing-page-container">
      <Header activePage="pricing" />

      <section className="pricing-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '72px', color: 'white' }}>Pricing</h1>
          <div className="breadcrumb" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <span>/</span>
            <span style={{ color: '#8C0AF7' }}>Pricing</span>
          </div>
        </div>
      </section>

      <section className="pricing-cards-section" style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="pricing-v2-grid">
            {pricingPlans.map((plan, i) => (
              <div key={i} className="pricing-v2-card">
                <div className="pricing-v2-top" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.7)), url(${plan.img})` }}>
                  <div className="pricing-v2-icon-wrap">{plan.icon}</div>
                  <h3>{plan.title} Package</h3>
                  <p>Our {plan.title.toLowerCase()} tier offers exceptional value for your next event.</p>
                </div>
                <div className="pricing-v2-bottom">
                  <p className="price-v2-main"><span className="price-purple">${plan.price}/</span><span className="price-white">per event</span></p>
                  <ul className="pricing-v2-features">
                    {plan.features.map((feat, idx) => (<li key={idx}><Check size={18} className="check-purple" /> {feat}</li>))}
                  </ul>
                  <button className="book-event-v2-btn" onClick={() => navigate('/contact')}>Book Your Event</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pixel-faq" style={{ padding: '120px 0', background: '#0B011E' }}>
        <div className="container">
          <div className="faq-header-split">
            <h2 className="faq-main-title">Frequently Asked <span className="purple-span">Questions</span></h2>
          </div>
          <div className="faq-content-layout">
            <div className="faq-visual-collage">
              <div className="collage-column">
                <img src={faq4} alt="FAQ" className="collage-img small" />
                <img src={faq1} alt="FAQ" className="collage-img large" />
              </div>
              <div className="collage-column">
                <img src={faq2} alt="FAQ" className="collage-img large" />
                <img src={faq3} alt="FAQ" className="collage-img small" />
              </div>
            </div>
            <div className="faq-accordion-side">
              {["What is included in the Silver package?", "Can I customize a package?", "Are there hidden costs?", "Do you offer multi-day discounts?"].map((q, i) => (
                <div key={i} className="faq-pill-item">
                  <span>{q}?</span>
                  <ChevronDown size={20} className="purple-icon" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pixel-testimonials" style={{ padding: '120px 0' }}>
        <div className="container testimonial-layout">
          <div className="testimonial-side-nav">
            <div className="about-badge"><LayoutGrid size={16} className="purple-bird" /> Testimonial</div>
            <h2 className="testimonial-header-title">What Our <span className="purple-span">Clients Say</span></h2>
            <div className="testimonial-cat-list">
              {testimonialCategories.map((cat, i) => (
                <div key={i} className={`testimonial-cat-pill ${cat.active ? 'active' : ''}`}>
                  {cat.icon}<span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="testimonial-card-main">
            <div className="quote-badge-purple"><Quote fill="white" size={32} /></div>
            <div className="testi-content-inner">
               <div className="testi-avatar-box"><img src={member1} alt="Avatar" /></div>
               <h3>David Kim</h3>
               <p className="testi-meta-sub">Product Launch, Seattle</p>
               <div className="testi-stars">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#8C0AF7" color="#8C0AF7" />)}</div>
               <p className="testi-text-desc">"Eventsy provided exceptional value for our product launch. Their coordination was seamless."</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
