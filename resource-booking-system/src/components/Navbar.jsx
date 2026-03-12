import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Resource Booking</h2>
      <div>
        <Link to="/">Login</Link>
        <Link to="/dashboard">Resources</Link>
      </div>
    </nav>
  );
}

export default Navbar;