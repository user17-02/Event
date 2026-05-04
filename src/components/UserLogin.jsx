import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Header from './common/Header';
import Footer from './common/Footer';
import './UserAuth.css';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      const redirect = localStorage.getItem('redirectAfterLogin') || '/';
      localStorage.removeItem('redirectAfterLogin');
      navigate(redirect);
    } catch (err) {
      console.error('Login error:', err);
      setError(typeof err === 'string' ? err : (err.response?.data?.message || err.message || 'Login failed'));
    }
  };

  return (
    <>
      <Header />
      <div className="user-auth-container">
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Login to Eventsy</h2>
          {error && <p className="error">{error}</p>}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="auth-btn">Login</button>
          <p className="auth-switch">Don't have an account? <Link to="/register">Register here</Link></p>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default UserLogin;
