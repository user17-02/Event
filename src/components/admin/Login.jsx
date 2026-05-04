import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Header from '../common/Header';
import Footer from '../common/Footer';
import './Admin.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error('Admin login error:', err);
      setError(typeof err === 'string' ? err : (err.response?.data?.message || err.message || 'Invalid email or password'));
    }
  };

  return (
    <>
      <Header />
      <div className="login-container" style={{ paddingTop: '100px', minHeight: '100vh' }}>
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Admin Login</h2>
          {error && <p className="error">{error}</p>}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>Login</button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Login;
