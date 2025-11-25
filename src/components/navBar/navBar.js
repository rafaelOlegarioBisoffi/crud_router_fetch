import { Link, useNavigate } from 'react-router-dom';
import './navBar.css';

export default function NavBar({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          CRUD ROUTER
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/lista" className="nav-link">
              Lista de Contatos
            </Link>
          </li>
          <li>
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
