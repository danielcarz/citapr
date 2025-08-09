// Navbar.jsx
import { NavLink, useNavigate } from 'react-router-dom';
import '../../styles/CALENDAR/Navbar.css';

export const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('auth');
    navigate('/auth', { replace: true });
  };

  const linkClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">CitaPro</h1>
        <ul className="nav-links">
          <li><NavLink to="/home" className={linkClass}>Home</NavLink></li>
          <li><NavLink to="/appointments" className={linkClass}>Appointments</NavLink></li>
          <li><NavLink to="/doctors" className={linkClass}>Doctors</NavLink></li>
          <li><NavLink to="/payments" className={linkClass}>Payments</NavLink></li>
          <li><NavLink to="/records" className={linkClass}>Medical Records</NavLink></li>
        </ul>
      </div>

      <div className="navbar-right">
        <button className="lang-btn" type="button">EN</button>
        <div className="icon notification" role="button" tabIndex={0}>🔔</div>
        <div className="icon profile" role="button" tabIndex={0}>👤</div>
        <button className="logout-btn" type="button" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};
