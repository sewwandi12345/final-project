import React from 'react';
import { FaFacebook, FaTwitter, FaGoogle, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2>Dumbara Tourse</h2>
          <p>Welcome & Enjoy</p>
        </div>
        <div className="footer-social">
          <a href="#" className="social-icon"><FaFacebook /></a>
          <a href="#" className="social-icon"><FaTwitter /></a>
          <a href="#" className="social-icon"><FaGoogle /></a>
          <a href="#" className="social-icon"><FaInstagram /></a>
          <a href="#" className="social-icon"><FaLinkedin /></a>
          <a href="#" className="social-icon"><FaGithub /></a>
        </div>
      </div>
      <div className="footer-nav">
        <div className="nav-column">
          <h4>Dumbara Tourse</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
        <div className="nav-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div className="nav-column">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">Email Us</a></li>
            <li><a href="#">Live Chat</a></li>
            <li><a href="#">Phone Support</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Dumbara Tourse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
