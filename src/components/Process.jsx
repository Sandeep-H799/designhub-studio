import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import './Process.css';

const Process = () => {
  const containerRef = useRef(null);
  
  const steps = [
    { number: '01', title: 'Discovery & Planning', description: 'We analyze your requirements, target audience, and business goals to create a roadmap.' },
    { number: '02', title: 'Design & Prototyping', description: 'Creating wireframes and visual designs that align with your brand and provide excellent UX.' },
    { number: '03', title: 'Development', description: 'Building your website using modern technologies and best practices for optimal performance.' },
    { number: '04', title: 'Testing & QA', description: 'Rigorous testing across devices and browsers to ensure flawless functionality.' },
    { number: '05', title: 'Deployment & Launch', description: 'Seamless deployment to production servers with proper configuration and optimization.' },
    { number: '06', title: 'Maintenance & Support', description: 'Ongoing support, updates, and maintenance to keep your website secure.' }
  ];

  // Scroll Tracking Logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate the position of the glowing comet
  const cometMove = useTransform(scaleY, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="process-section" ref={containerRef}>
      <div className="container">
        <div className="header-content">
          <h2 className="section-title">Our Development Process</h2>
          <p className="section-subtitle">
            A systematic approach to deliver exceptional web solutions from concept to deployment
          </p>
        </div>

        <div className="timeline-wrapper">
          {/* Static Background Line */}
          <div className="timeline-line-bg" />

          {/* Animated Progress Line */}
          <motion.div 
            className="timeline-line-progress" 
            style={{ scaleY, originY: 0 }}
          />

          {/* Traveling Comet Glow */}
          <motion.div 
            className="comet-glow"
            style={{ top: cometMove }}
          >
            <div className="comet-core" />
          </motion.div>

          <div className="steps-container">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                className={`process-item ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="step-card">
                  <div className="step-badge">{step.number}</div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                
                {/* The Dot on the timeline */}
                <div className="timeline-dot">
                    <motion.div 
                      className="dot-inner"
                      style={{ 
                        backgroundColor: index / (steps.length - 1) <= scrollYProgress.get() ? '#a855f7' : '#1e293b' 
                      }}
                    />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;