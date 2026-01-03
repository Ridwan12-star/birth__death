import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Button from './Button';
import './Navbar.css';

const Navbar = ({ title, user }) => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1 className="navbar-title">{title}</h1>
          {user?.hospitalName && (
            <span className="navbar-subtitle">{user.hospitalName}</span>
          )}
        </div>
        <div className="navbar-actions">
          <span className="navbar-user">
            {user?.role === 'admin' ? 'Administrator' : 'Hospital User'}
          </span>
          <Button variant="ghost" size="small" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
