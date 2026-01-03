import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import './Login.css';

const Login = () => {
  const [loginType, setLoginType] = useState('admin'); // 'admin' or 'hospital'
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLoginTypeChange = (type) => {
    setLoginType(type);
    setForm({ username: '', password: '' });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    setLoading(true);

    try {
      const res = await login(form.username, form.password);

      if (res.success) {
        const role = localStorage.getItem('role');

        // Verify the user's role matches the selected login type (with helpful message)
        if (loginType === 'admin' && role !== 'admin') {
          setError('This account is not an admin. Please use "Hospital User Login" instead.');
          setLoading(false);
          // Auto-switch to hospital login type
          setTimeout(() => setLoginType('hospital'), 2000);
          return;
        }

        if (loginType === 'hospital' && role === 'admin') {
          setError('This account is an admin. Please use "Admin Login" instead.');
          setLoading(false);
          // Auto-switch to admin login type
          setTimeout(() => setLoginType('admin'), 2000);
          return;
        }

        // Success - redirect based on actual role
        navigate(role === 'admin' ? '/admin' : '/dashboard');
      } else {
        setError(res.error || 'Invalid credentials. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please check that the backend server is running on port 5000.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-branding">
            <div className="login-logo">🏥</div>
            <h1 className="login-title">Birth & Death Registration System</h1>
            <p className="login-subtitle">
              Secure and efficient registration management for healthcare institutions
            </p>
          </div>
        </div>
        <div className="login-right">
          <Card className="login-card" padding="large">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Choose your login type</p>
            </div>

            {/* Login Type Selector */}
            <div className="login-type-selector">
              <button
                type="button"
                className={`login-type-btn ${loginType === 'admin' ? 'active' : ''}`}
                onClick={() => handleLoginTypeChange('admin')}
              >
                <span className="login-type-icon">👤</span>
                <span>Admin Login</span>
              </button>
              <button
                type="button"
                className={`login-type-btn ${loginType === 'hospital' ? 'active' : ''}`}
                onClick={() => handleLoginTypeChange('hospital')}
              >
                <span className="login-type-icon">🏥</span>
                <span>Hospital User Login</span>
              </button>
            </div>

            {error && (
              <div className="login-error fade-in">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-type-info">
                <p>
                  {loginType === 'admin'
                    ? 'Sign in as Administrator to review and manage registrations'
                    : 'Sign in as Hospital User to submit birth and death registrations'}
                </p>
              </div>

              <Input
                label="Username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                required
                fullWidth
                placeholder={loginType === 'admin' ? 'Enter admin username' : 'Enter your username'}
                autoComplete="username"
              />

              <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                fullWidth
                placeholder="Enter your password"
                autoComplete="current-password"
              />

              <Button
                type="submit"
                variant="primary"
                size="large"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                {loginType === 'admin' ? 'Sign In as Admin' : 'Sign In as Hospital User'}
              </Button>
            </form>

            <div className="login-footer">
              <p>Need help? Contact your system administrator</p>

            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;

