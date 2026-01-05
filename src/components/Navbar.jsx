import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const isAuth = localStorage.getItem("isAuth");
  const username = localStorage.getItem("loggedUser");

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  return (
    <header className="navbar">
      {/* LEFT: Logo + Name */}
      <div className="navbar-left">
        <span className="logo-icon">🏡</span>
        <span className="logo-text">Narayan's Estate</span>
      </div>

      {/* RIGHT: Menu */}
      <nav className="navbar-right">
        {isAuth && (
          <>
            <Link to="/">Dashboard</Link>
            <Link to="/about">About</Link>
            <Link to="/properties">Properties</Link>
            <Link to="/contact">Contact</Link>

            <span className="navbar-user">
              Hi, <strong>{username}</strong>
            </span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {!isAuth && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
