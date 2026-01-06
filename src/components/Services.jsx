import React from 'react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '🎨',
      title: 'Custom Website Design',
      description: 'Beautiful, responsive websites tailored to your brand and business needs with modern design principles.',
      glowColor: '102, 126, 234' // Blue/Indigo
    },
    {
      icon: '🛒',
      title: 'E-commerce Solutions',
      description: 'Complete online store development with secure payment processing, inventory management, and user-friendly interfaces.',
      glowColor: '34, 197, 94'  // Green
    },
    {
      icon: '📱',
      title: 'Web Applications',
      description: 'Dynamic web apps with advanced functionality, real-time features, and seamless user experiences.',
      glowColor: '249, 115, 22' // Orange
    },
    {
      icon: '🚀',
      title: 'Landing Pages',
      description: 'High-converting landing pages optimized for lead generation and marketing campaigns.',
      glowColor: '236, 72, 153' // Pink
    },
    {
      icon: '☁️',
      title: 'Deployment & Hosting',
      description: 'Seamless deployment to cloud platforms with ongoing maintenance and performance optimization.',
      glowColor: '6, 182, 212'  // Cyan
    },
    {
      icon: '📈',
      title: 'SEO Optimization',
      description: 'Search engine optimization to improve visibility and drive organic traffic to your website.',
      glowColor: '168, 85, 247' // Purple
    }
  ]

  const handleMouseMove = (e) => {
    const { currentTarget: target, clientX, clientY } = e;
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="title">Our Services</h2>
        <p className="subtitle">
          Comprehensive web development solutions to establish and grow your online presence
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card" 
              onMouseMove={handleMouseMove}
              /* We pass the unique color variable here */
              style={{ '--card-glow-color': service.glowColor }} 
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services