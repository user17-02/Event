import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Header from './common/Header';
import Footer from './common/Footer';
import './UserAuth.css';

const UserRegister = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      // Removed redirect persistence, redirect immediately to login
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
      setError(typeof err === 'string' ? err : (err.response?.data?.message || err.message || 'Registration failed'));
    }
  };

  return (
    <>
      <Header />
      <div className="user-auth-container">
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Join Eventsy</h2>
          {error && <p className="error">{error}</p>}
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="auth-btn">Register</button>
          <p className="auth-switch">Already have an account? <Link to="/login">Login here</Link></p>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default UserRegister;
