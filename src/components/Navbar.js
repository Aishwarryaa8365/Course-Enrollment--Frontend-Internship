import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-title">Course Enrollment and Waitlist</div>
      <div className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact-us">Contact Us</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
