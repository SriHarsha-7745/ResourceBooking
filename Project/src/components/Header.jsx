import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2>Resource Booking System</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}

export default Header;