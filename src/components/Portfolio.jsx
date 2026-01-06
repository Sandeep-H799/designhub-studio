import React, { useEffect, useRef } from "react";
import "./Portfolio.css";

const Portfolio = () => {
  const sectionRef = useRef([]);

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

    sectionRef.current.forEach(el => el && observer.observe(el));
  }, []);

  const projects = [
    {
      title: "E-commerce Platform",
      description: "Modern e-commerce solution with secure payments and inventory control.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Corporate Website",
      description: "Professional business website with CMS and responsive design.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "CSS3", "PostgreSQL"]
    },
    {
      title: "SaaS Dashboard",
      description: "Scalable analytics dashboard with real-time data.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "TypeScript", "Firebase"]
    }
  ];

  return (
    <section className="portfolio-section">
      <h2 className="portfolio-heading">Selected Work</h2>
      <p className="portfolio-subheading">
        A showcase of our latest digital projects
      </p>

      {projects.map((project, index) => (
        <div
          key={index}
          ref={el => (sectionRef.current[index] = el)}
          className="portfolio-card"
        >
          <div className="portfolio-image">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="portfolio-details">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tech-stack">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <button className="case-btn">View Case Study</button>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Portfolio;
