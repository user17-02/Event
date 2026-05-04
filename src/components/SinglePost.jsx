import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './SinglePost.css';
import { 
  ArrowUpRight, 
  User, 
  Calendar, 
  FileText, 
  Facebook, 
  Linkedin, 
  Instagram 
} from 'lucide-react';

// Import local assets
import heroImg from '../assets/Hero-1.1.webp';
import featuredImg from '../assets/Hero-Music.jpg';
import recent1 from '../assets/Hero-Music-1024x691.jpg';
import gallery1 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import gallery2 from '../assets/Hero-Music-1024x691.jpg';
import gallery3 from '../assets/Hero-birthday-1024x655.jpg';

const SinglePost = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="single-post-container">
      <Header activePage="blog" />

      {/* Hero Section */}
      <section className="post-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})`, padding: '180px 0 100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '72px', color: 'white' }}>Single Post</h1>
          <div className="breadcrumb" style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: 'white' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <ArrowUpRight size={14} />
            <span style={{ color: '#8C0AF7' }}>Single Post</span>
          </div>
        </div>
      </section>

      {/* Post Content */}
      <section className="post-main-section" style={{ padding: '120px 0' }}>
        <div className="container post-layout">
          <div className="post-content-area">
            <h2 className="post-main-title" style={{ fontSize: '48px', marginBottom: '20px' }}>Live Shows & Concerts</h2>
            <div className="post-meta-strip" style={{ display: 'flex', gap: '30px', marginBottom: '40px', color: '#7A7A84' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={18} color="#8C0AF7" /><span>RoxThemes</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FileText size={18} color="#8C0AF7" /><span>Entertainment</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={18} color="#8C0AF7" /><span>Sep 20, 2025</span></div>
            </div>
            
            <div className="featured-image-wrap" style={{ marginBottom: '40px' }}>
              <img src={featuredImg} alt="Live Show" style={{ width: '100%', borderRadius: '30px' }} />
            </div>

            <div className="post-text-content" style={{ fontSize: '18px', lineHeight: '1.8' }}>
              <p>
                Live shows and concerts require a unique blend of technical expertise and creative vision. From stadium-sized music festivals to intimate club performances, our team manages every aspect of production.
              </p>
              
              <div className="post-gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', margin: '40px 0' }}>
                <img src={gallery1} alt="G1" style={{ borderRadius: '20px', width: '100%', height: '200px', objectFit: 'cover' }} />
                <img src={gallery2} alt="G2" style={{ borderRadius: '20px', width: '100%', height: '200px', objectFit: 'cover' }} />
                <img src={gallery3} alt="G3" style={{ borderRadius: '20px', width: '100%', height: '200px', objectFit: 'cover' }} />
              </div>

              <p>
                Successful concert management starts with meticulous planning and continues through seamless execution on the night of the show. We work closely with artists and venue managers to coordinate logistics.
              </p>
            </div>
          </div>

          <aside className="post-sidebar">
            <div className="sidebar-widget" style={{ background: '#11102E', padding: '40px', borderRadius: '30px', marginBottom: '30px' }}>
              <h3>Recent Post</h3>
              <div className="recent-posts-list" style={{ marginTop: '20px' }}>
                <div className="recent-post-item" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <img src={recent1} alt="" style={{ width: '80px', height: '80px', borderRadius: '15px', objectFit: 'cover' }} />
                  <div><h4 style={{ fontSize: '16px', margin: 0 }}>How professional planners negotiate...</h4></div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SinglePost;
