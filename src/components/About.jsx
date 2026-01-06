import React, { useEffect, useRef } from "react";
import "./About.css";

const About = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach(el => el && observer.observe(el));
  }, []);

  return (
    <section className="about-section">
      <div className="about-wrapper">
        {/* LEFT */}
        <div className="about-left">
          <h2>
            Why Choose <span>DesignHubStudio</span>
          </h2>
          <h3 className="subtitle">
            Delivering top-tier digital solutions with precision and innovation.
          </h3>

          <div
            className="info-card"
            ref={el => (cardsRef.current[0] = el)}
          >
            <div className="icon-container"> <img src="https://res.cloudinary.com/dqpkuciqp/image/upload/v1767626995/encription_1_behwiu.png" className="icon-image" alt="#" /> </div>
            <h4>End-to-End Solutions</h4> 
            <p>From concept to launch.</p>
          </div>

          <div
            className="info-card"
            ref={el => (cardsRef.current[1] = el)}
          >
            <div className="icon-container"> <img src="https://res.cloudinary.com/dqpkuciqp/image/upload/v1767626995/server_znnlhi.png" className="icon-image" alt="#" /> </div>
            <h4>Modern Tech Stack</h4>
            <p>Cutting-edge technologies.</p>
          </div>

          <div
            className="info-card"
            ref={el => (cardsRef.current[2] = el)}
          >
            <div className="icon-container"> <img src="https://res.cloudinary.com/dqpkuciqp/image/upload/v1767626995/seo_o4vw66.png" className="icon-image" alt="#" /> </div>
            <h4>Performance & SEO Focused</h4>
            <p>Optimized for growth.</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          <div
            className="glow-card blue"
            ref={el => (cardsRef.current[3] = el)}
          >
            <h4>Fast Load Times</h4>
            <p>Under 1 Second</p>
          </div>

          <div
            className="glow-card purple"
            ref={el => (cardsRef.current[4] = el)}
          >
            <h4>Scalable Architecture</h4>
            <p>Built to Grow</p>
          </div>

          <div
            className="glow-card blue"
            ref={el => (cardsRef.current[5] = el)}
          >
            <h4>Conversion-Focused UI</h4>
            <p>Boosts Engagement</p>
          </div>

          <div
            className="glow-card purple"
            ref={el => (cardsRef.current[6] = el)}
          >
            <h4>Secure Deployment</h4>
            <p>Enterprise-Level Security</p>
          </div>

          <div
            className="glow-card wide"
            ref={el => (cardsRef.current[7] = el)}
          >
            <h4>Cross-Device Ready</h4>
            <p>Seamless Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
