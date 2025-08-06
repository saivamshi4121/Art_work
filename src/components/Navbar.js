import React, { useState } from "react";
import "./Navbar.css";
import { FaHome, FaImages, FaUserFriends, FaInfoCircle, FaEnvelope } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/", icon: <FaHome size={20} /> },
  { name: "Gallery", href: "/gallery", icon: <FaImages size={20} /> },
  { name: "Artists", href: "/artists", icon: <FaUserFriends size={20} /> },
  { name: "About", href: "/about", icon: <FaInfoCircle size={20} /> },
  { name: "Contact", href: "/contact", icon: <FaEnvelope size={20} /> },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar-capsule navbar-small">
      <a href="/" className="navbar-logo">
        <span className="navbar-logo-bold">Art</span> Gallery
      </a>
      <ul className={`navbar-links ${open ? "open" : ""}`}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <a href={link.href} onClick={() => setOpen(false)} title={link.name}>
              {link.icon}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`navbar-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
} 