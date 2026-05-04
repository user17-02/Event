import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import './Blog.css';
import { ArrowUpRight, User, Calendar } from 'lucide-react';

// Import local assets
import heroImg from '../assets/Hero-1.2.webp';
import post1 from '../assets/Hero-Music-1024x691.jpg';
import post2 from '../assets/Hero-birthday-1024x655.jpg';
import post3 from '../assets/hero-chain.jpeg';
import post4 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import post5 from '../assets/Corporate-Hero.webp';
import post6 from '../assets/About-4--scaled-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';

const Blog = () => {
  const navigate = useNavigate();
  const [newsEmail, setNewsEmail] = useState('');

  const blogPosts = [
    { img: post1, title: "Why Hiring an Event Planner Saves You Money", excerpt: "Professional planners negotiate better rates and prevent costly mistakes...", author: "azizul", date: "Sep 7, 2025" },
    { img: post2, title: "Creative Birthday Party Themes for All Ages", excerpt: "From jungle safaris to neon glow parties, find the perfect theme...", author: "azizul", date: "Sep 7, 2025" },
    { img: post3, title: "How to Choose the Perfect Event Venue", excerpt: "A checklist to help you find the right space for your needs...", author: "azizul", date: "Sep 7, 2025" },
    { img: post4, title: "Client Story: From Vision to Reality", excerpt: "See how we brought a complex corporate vision to life...", author: "azizul", date: "Sep 7, 2025" },
    { img: post5, title: "The Ultimate Wedding Planning Timeline", excerpt: "A month-by-month guide to keep your planning on track...", author: "azizul", date: "Sep 7, 2025" },
    { img: post6, title: "How to Plan a Corporate Summit", excerpt: "Strategic tips for managing high-profile professional events...", author: "azizul", date: "Sep 7, 2025" }
  ];

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact/subscribe', { email: newsEmail });
      alert('Subscribed!');
      setNewsEmail('');
    } catch (err) {
      alert('Failed to subscribe.');
    }
  };

  return (
    <div className="blog-page-container">
      <Header activePage="blog" />

      <section className="blog-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '72px', color: 'white' }}>Blog</h1>
          <div className="breadcrumb" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <span>/</span>
            <span style={{ color: '#8C0AF7' }}>Blog</span>
          </div>
        </div>
      </section>

      <section className="blog-grid-section" style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="blog-v2-grid">
            {blogPosts.map((post, i) => (
              <div key={i} className="blog-v2-card" style={{ background: '#11102E', borderRadius: '30px', overflow: 'hidden' }}>
                <div className="blog-v2-img-wrap"><img src={post.img} alt={post.title} style={{ width: '100%', height: '250px', objectFit: 'cover' }} /></div>
                <div className="blog-v2-content" style={{ padding: '30px' }}>
                  <div className="blog-v2-meta" style={{ display: 'flex', gap: '20px', marginBottom: '15px', color: '#7A7A84' }}>
                    <div className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><User size={16} /><span>{post.author}</span></div>
                    <div className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={16} /><span>{post.date}</span></div>
                  </div>
                  <h3>{post.title}</h3>
                  <p style={{ margin: '15px 0 25px' }}>{post.excerpt}</p>
                  <button className="blog-read-more" onClick={() => navigate('/single-post')} style={{ background: 'none', border: 'none', color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>Read More <ArrowUpRight size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pixel-newsletter" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="newsletter-pill-box">
             <div className="newsletter-text">
                <h2>Subscribe To Our Updates</h2>
                <p>Stay updated with the latest events and stories.</p>
             </div>
             <div className="newsletter-form">
                <form className="input-wrap" onSubmit={handleSubscribe}>
                   <input type="email" placeholder="Email" value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)} required />
                   <button type="submit" className="send-icon-btn"><ArrowUpRight size={20} /></button>
                </form>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
