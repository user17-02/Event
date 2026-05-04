import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Youtube, 
  Linkedin 
} from 'lucide-react';
import logo from '../../assets/Organzaa.png';
import post1 from '../../assets/Hero-Music-1024x691.jpg';
import post2 from '../../assets/Hero-birthday-1024x655.jpg';
import post3 from '../../assets/hero-chain.jpeg';

const Footer = () => {
  return (
    <footer className="footer-exact">
      <div className="container footer-grid-exact">
        <div className="col-about">
          <img src={logo} alt="Eventsy" className="footer-logo-img" />
          <p className="footer-desc">Eventsy is a premier event management agency dedicated to bringing your vision to life with precision and creativity. We specialize in corporate summits, luxury weddings, and high-profile social gatherings.</p>
          <div className="social-links-exact">
            <div className="social-circle"><Facebook size={14} color="white" /></div>
            <div className="social-circle"><Twitter size={14} color="white" /></div>
            <div className="social-circle"><Youtube size={14} color="white" /></div>
            <div className="social-circle"><Linkedin size={14} color="white" /></div>
          </div>
        </div>
        <div className="col-links">
          <h4>Quick links</h4>
          <ul>
            <li><ArrowUpRight size={16} /> <Link to="/about">About</Link></li>
            <li><ArrowUpRight size={16} /> <Link to="/services">Services</Link></li>
            <li><ArrowUpRight size={16} /> <Link to="/blog">Blog</Link></li>
            <li><ArrowUpRight size={16} /> <Link to="/projects">Projects</Link></li>
            <li><ArrowUpRight size={16} /> <Link to="/team">Pages</Link></li>
            <li><ArrowUpRight size={16} /> <Link to="/faq">FAQ's</Link></li>
          </ul>
        </div>
        <div className="col-contact">
          <h4>Contact Us</h4>
          <div className="contact-item-exact">
            <div className="purple-circle-icon"><Phone size={20} color="white" /></div>
            <div className="contact-details-exact">
              <h5>Phone Number</h5>
              <p>+1 0109-1812-347</p>
            </div>
          </div>
          <div className="contact-item-exact">
            <div className="purple-circle-icon"><Mail size={20} color="white" /></div>
            <div className="contact-details-exact">
              <h5>Email Address</h5>
              <p>contact@eventsy.com</p>
            </div>
          </div>
          <div className="contact-item-exact">
            <div className="purple-circle-icon"><MapPin size={20} color="white" /></div>
            <div className="contact-details-exact">
              <h5>Address</h5>
              <p>12/7 New Town, 245x Town</p>
            </div>
          </div>
        </div>
        <div className="col-posts">
          <h4>Recent Posts</h4>
          <div className="post-item-exact">
            <img src={post1} alt="" />
            <p>Why Hiring an Event Planner Saves You Money</p>
          </div>
          <div className="post-item-exact">
            <img src={post2} alt="" />
            <p>Creative Birthday Party Themes for All Ages</p>
          </div>
          <div className="post-item-exact">
            <img src={post3} alt="" />
            <p>How to Choose the Perfect Event Venue</p>
          </div>
        </div>
      </div>
      <div className="container footer-bottom-exact">
        <p>© 2025 Eventsy. All rights reserved. Designed & Developed by Eventsy.</p>
        <div className="bottom-links-exact">
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
