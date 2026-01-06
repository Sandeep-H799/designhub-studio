import React from 'react';
import Spline from '@splinetool/react-spline'; // Fixed import
import Example from './EncryptButton';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      
      <div className="hero-container">
        {/* Left Side: Content */}
        <div className="hero-content">
          <h1 className="fade-in">End-to-End Web Development Solutions</h1>
          <p className="fade-in delay-1">
            Transform your business with professional web development services. 
            From custom websites to complex web applications, we deliver 
            exceptional digital experiences that drive results.
          </p>
          <div className="hero-buttons fade-in delay-2">
            <a href="#get-started" className="btn primary-btn">Get Started</a>
            <a href="#services" className="btn secondary-btn">Our Services</a>
          </div>
        </div>

        {/* Right Side: Spline 3D Scene */}
        <div className="hero-spline-wrapper fade-in delay-1">
          <Spline
            scene="https://prod.spline.design/U4SusR477mcbL27g/scene.splinecode" 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;