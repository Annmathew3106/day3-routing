import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Logo */}
      <div className="navbar-logo">HASH</div>

      {/* Links */}
      <div className="navbar-links">
        <Link to="/home" className="nav-box">Home</Link>
        <Link to="/about" className="nav-box">About</Link>
        <Link to="/events" className="nav-box">Events</Link>
      </div>
    </nav>
  );
};

export default Navbar;
