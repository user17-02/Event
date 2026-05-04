import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import AuthContext from '../context/AuthContext';
import './Team.css';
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
  Users,
  Mic2,
  Send,
  Trophy,
  Cake,
  Briefcase,
  GraduationCap,
  Star,
  Quote,
  Mic
} from 'lucide-react';

// Import local assets
import logo from '../assets/Eventsy-logo.png';
import heroImg from '../assets/Hero-1.1.webp';
import about1 from '../assets/About-1-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import about3 from '../assets/About-3-rjmt7c2qtehw810juxc1sc74g96y73kgoeeazo0du4.webp';
import team31 from '../assets/team_31.png';
import team6 from '../assets/team_6.png';
import member1 from '../assets/member_1-removebg-preview.png';
import post1 from '../assets/Hero-Music-1024x691.jpg';
import post2 from '../assets/Hero-birthday-1024x655.jpg';
import post3 from '../assets/hero-chain.jpeg';
import testimonialBg from '../assets/Hero-birthday.jpg';
import clientImg from '../assets/team_6.png';

const Team = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const eventList = [
    { day: "19", month: "Nov", title: "Festive Anniversary Celebration.", location: "Miami Beach, Florida", img: post2 },
    { day: "19", month: "Nov", title: "Anniversary Celebration.", location: "Miami Beach, Florida", img: post3 },
    { day: "19", month: "Nov", title: "Live Music & Dance: Anniversary Bash.", location: "Miami Beach, Florida", img: post1 }
  ];

  const teamMembers = [
    { name: "Olivia Martinez", role: "Founder & CEO", img: about1 },
    { name: "Ethan Bennett", role: "Managing Director", img: team31 },
    { name: "Sophia Collins", role: "Lead Event Planner", img: team6 },
    { name: "James Parker", role: "Client Relationship Manager", img: member1 },
    { name: "Amelia Wright", role: "Creative Director", img: about3 },
    { name: "Lucas Gray", role: "Logistics Manager", img: about1 }
  ];

  return (
    <div className="team-page-container">
      <Header activePage="team" />

      {/* Hero Section */}
      <section className="team-hero" style={{ backgroundImage: `linear-gradient(rgba(3, 7, 28, 0.7), rgba(3, 7, 28, 0.9)), url(${heroImg})` }}>
        <div className="container">
          <div className="team-hero-content">
            <h1>Our Team</h1>
            <div className="breadcrumb-v3">
              <Link to="/" className="crumb-item">Home</Link>
              <ChevronRight size={16} className="crumb-arrow" />
              <span className="crumb-item active">Our Team</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="team-grid-section-v3">
        <div className="container">
          <div className="team-grid-v3">
            {teamMembers.map((m, i) => (
              <div key={i} className="team-card-v3">
                <div className="team-img-v3-container">
                   <div className="team-purple-circle"></div>
                   <img src={m.img} alt={m.name} className="team-v2-avatar" />
                </div>
                <div className="team-v2-info">
                  <h3>{m.name}</h3>
                  <p className="team-v2-role">{m.role}</p>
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

      <Footer />
    </div>
  );
};

export default Team;
