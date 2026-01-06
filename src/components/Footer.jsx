import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3> DeginHubStudio </h3>
              <p>
                Professional web development services that help businesses 
                establish a strong online presence and drive growth.
              </p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Custom Website Design</a></li>
              <li><a href="#services">E-commerce Solutions</a></li>
              <li><a href="#services">Web Applications</a></li>
              <li><a href="#services">Landing Pages</a></li>
              <li><a href="#services">SEO Optimization</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">GitHub</a>
              <a href="#" className="social-link">Dribbble</a>
            </div>
            <div className="footer-contact">
              <p> designhubstudio05@gmail.com </p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 DesignHubStudio. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

        

      </div>
    </footer>
  )
}

export default Footer
