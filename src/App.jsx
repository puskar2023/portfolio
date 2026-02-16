import React, { useEffect, useRef, useState } from "react";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiFramer,
  SiNextdotjs,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiFigma,
  SiExpress,
} from "react-icons/si";
import { MapPin } from "lucide-react";

import "./App.css";
import "./index.css";
import profile from "./assets/profile.jpeg";
import profilesvg from "./assets/profile.svg";
import project1 from "./assets/project1.svg";
import project2 from "./assets/project2.svg";
import project3 from "./assets/project3.svg";

function Typewriter({ texts = ["I am a web developer"], speed = 120 }) {
  const [display, setDisplay] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const fullText = texts[textIndex % texts.length];

    if (!isDeleting) {
      timeout = setTimeout(() => {
        setDisplay(fullText.slice(0, display.length + 1));
      }, speed);
    } else {
      timeout = setTimeout(() => {
        setDisplay(fullText.slice(0, display.length - 1));
      }, speed / 2);
    }

    if (!isDeleting && display === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && display === "") {
      setIsDeleting(false);
      setTextIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [display, isDeleting, textIndex, speed, texts]);

  return (
    <span className="typewriter">
      {display}
      <span className="cursor" />
    </span>
  );
}

function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useRevealOnScroll();
  const sections = ["home", "about", "skills", "projects", "resume", "contact"];
  const navRef = useRef(null);
  const [projectsCollapsed, setProjectsCollapsed] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const fromTop = window.scrollY + 80;
      sections.forEach((id) => {
        const section = document.getElementById(id);
        const link = navRef.current?.querySelector(`a[href="#${id}"]`);
        if (!section || !link) return;
        if (
          section.offsetTop <= fromTop &&
          section.offsetTop + section.offsetHeight > fromTop
        ) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const projectsSection = document.getElementById("projects");
    if (!projectsSection) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setProjectsCollapsed(false);
        });
      },
      { threshold: 0.25 },
    );
    obs.observe(projectsSection);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <nav className="nav" ref={navRef}>
        <div className="brand">Puskar Mandal</div>
        <div className="links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* HOME SECTION */}
        <section id="home" className="hero section reveal">
          <div className="hero-inner">
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 className="title">Hi, I'm Puskar Mandal</h1>
                <h2 className="subtitle">
                  <Typewriter
                    texts={[
                      "I am a Web Developer",
                      "I integrate AI into web applications",
                      "I optimize performance and scalability",
                      "I build REST APIs with authentication",
                    ]}
                  />
                </h2>
                <p className="lead">
                  Full-stack developer building scalable, high-performance web applications.
Passionate about crafting seamless experiences from database to user interface.
                </p>
                <div className="hero-cta">
                  <a href="#projects" className="btn">
                    See Projects
                  </a>
                  <a href="#contact" className="btn ghost">
                    Contact Me
                  </a>
                </div>
              </div>
              <div className="hero-visual">
                <img src={profile} alt="profile" className="profile" />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about-section">
          <div className="about-container">
            <div className="about-image">
              <img
                src={profilesvg}
                alt="Profile"
              />
              <div className="glow-circle"></div>
            </div>

            <div className="about-content">
              <h3 className="about-title">
                About <span>Me</span>
              </h3>

              <p className="about-text">
                I'm a <strong>Full-Stack Developer</strong> focused on building
                intelligent, high-performance applications. I combine modern web
                technologies with <strong>AI integration </strong>
                to develop scalable systems and seamless user experiences
                powered by data and automation.
              </p>

              <p className="about-text">
                With strong expertise in the <strong>MERN</strong> stack, I
                design clean architectures, build responsive interfaces, and
                create efficient backend systems that bring ideas to life. I'm
                continuously learning and refining my craft to stay ahead in the
                evolving tech landscape.
              </p>

              <div className="tech-stack">
                <FaReact />
                <FaJs />
                <FaHtml5 />
                <FaCss3Alt />
                <SiTailwindcss />
                <SiFramer />
                <SiNextdotjs />
                <SiExpress />
                <SiMongodb />
                <FaGithub />
                <SiFigma />
                {/* <SiTypescript /> */}
              </div>

              {/* <button className="about-btn">Download Resume</button> */}
              <a href="https://drive.google.com/file/d/1oaabud5SnpQGN4Mxpz_84dWuZwItWFai/view?usp=sharing" target="main"><button className="about-btn">Download Resume</button></a>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section reveal skills-section">
          <div className="section-header">
            <h2>
              Technical <span className="highlight">Expertise</span>
            </h2>
            <p className="section-subtitle">
              Technologies I master for building scalable, modern applications
            </p>
          </div>

          <div className="skills-container">
            {/* Frontend */}
            <div className="skill-category reveal">
              <h4 className="category-title">🎨 Frontend</h4>
              <div className="skills-grid">
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaReact />
                  </div>
                  <h5>React</h5>
                  <p>Components, Hooks, State Management</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaJs />
                  </div>
                  <h5>JavaScript</h5>
                  <p>ES6+, Async/Await, DOM APIs</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaHtml5 />
                  </div>
                  <h5>HTML5</h5>
                  <p>Semantic markup, Accessibility</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaCss3Alt />
                  </div>
                  <h5>CSS3</h5>
                  <p>Flexbox, Grid, Animations, Responsive</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <SiTailwindcss />
                  </div>
                  <h5>Tailwind CSS</h5>
                  <p>Utility-first, Custom configs</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <SiFramer />
                  </div>
                  <h5>Framer Motion</h5>
                  <p>Advanced animations & interactions</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <SiNextdotjs />
                  </div>
                  <h5>Next.js</h5>
                  <p>SSR, SSG, API routes, optimization</p>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div className="skill-category reveal">
              <h4 className="category-title">⚙️ Backend</h4>
              <div className="skills-grid">
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaJs />
                  </div>
                  <h5>Node.js</h5>
                  <p>
                    Server-Side JavaScript, Async Programming, Backend Logic
                  </p>
                </div>

                <div className="skill-card">
                  <div className="skill-icon">
                    <SiExpress />
                  </div>
                  <h5>Express.js</h5>
                  <p>REST APIs, Routing, Middleware Management</p>
                </div>

                <div className="skill-card">
                  <div className="skill-icon">
                    <SiMongodb />
                  </div>
                  <h5>MongoDB</h5>
                  <p>NoSQL, Aggregation, Indexing</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <FaGithub />
                  </div>
                  <h5>Git/GitHub</h5>
                  <p>Version control, Collaboration</p>
                </div>
                <div className="skill-card">
                  <div className="skill-icon">
                    <SiFigma />
                  </div>
                  <h5>Figma</h5>
                  <p>UI/UX Design, Prototyping</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className={`section reveal projects-section ${projectsCollapsed ? "collapsed" : "expanded"}`}
        >
          <div className="section-header">
            <h2>
              Featured <span className="highlight">Projects</span>
            </h2>
            <p className="section-subtitle">
              Showcasing my best work in web development and design
            </p>
          </div>

          <div className="projects-wrap">
            <div className="projects-grid">
              {/* Project 1 */}
              <article className="project-card reveal-stagger">
                <div className="project-image-wrapper">
                  <img src={project1} alt="E-Commerce Web Application" />
                  <div className="project-overlay"></div>
                  <div className="project-badge">React + Tailwind</div>
                </div>
                <div className="project-content">
                  <h4>E-Commerce Web Application</h4>
                  <p>
                    Created a dynamic e-commerce website using React and Redux
                    Toolkit for scalable state management. Utilized json-server
                    to simulate backend services and manage product and cart
                    data.
                  </p>
                  <div className="project-tags">
                    <span>React</span>
                    <span>Animations</span>
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link">
                      → View Project
                    </a>
                    <a
                      href="https://github.com/puskar2023/react-ecommerce-website-2.0"
                      className="project-link"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </article>

              {/* Project 2 */}
              <article className="project-card reveal-stagger">
                <div className="project-image-wrapper">
                  <img src={project2} alt="GPT-Powered Web Application" />
                  <div className="project-overlay"></div>
                  <div className="project-badge">React + Node.js</div>
                </div>
                <div className="project-content">
                  <h4>GPT-Powered Web Application</h4>
                  <p>
                    Designed and developed a GPT-based web application
                    integrating LLM APIs with a Retrieval-Augmented Generation
                    (RAG) pipeline.
                  </p>
                  <div className="project-tags">
                    <span>React</span>
                    <span>Node.js</span>
                    <span>Express.js</span>
                    <span>MongoDB</span>
                    <span>WebSockets</span>
                  </div>
                  <div className="project-links">
                    <a href="https://primegpt-ls30.onrender.com/" className="project-link">
                      → View Project
                    </a>
                    <a
                      href="https://github.com/puskar2023/primegpt"
                      className="project-link"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </article>

              {/* Project 3 */}
              <article className="project-card reveal-stagger">
                <div className="project-image-wrapper">
                  <img src={project3} alt="Fitness Tracker" />
                  <div className="project-overlay"></div>
                  <div className="project-badge">React</div>
                </div>
                <div className="project-content">
                  <h4>Recipe Management App</h4>
                  <p>
                    A React-based Recipe App where users can add, edit, and update recipes using Context API for global state management.
                  </p>
                  <div className="project-tags">
                    <span>React.js</span>
                    <span>Context API</span>
                    <span>React Router DOM</span>
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link">
                      → View Project
                    </a>
                    <a href="https://github.com/puskar2023/react-practice/tree/main/recipe-application" className="project-link">
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* RESUME SECTION */}
        <section id="resume" className="section reveal resume-section">
          <div className="section-header">
            <h2>
              Experience & <span className="highlight">Education</span>
            </h2>
            <p className="section-subtitle">
              My professional journey and credentials
            </p>
          </div>

          <div className="resume-content">
            {/* Experience */}
            <div className="timeline-section">
              <h3>💼 Experience</h3>
              <div className="timeline">
                <div className="timeline-item reveal">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-date">Jan 2026 - Feb 2026</div>
                    <h4>Web Development Intern</h4>
                    <p className="timeline-company">CodSoft</p>
                    <ul className="timeline-details">
                      <li>Built and enhanced scalable web applications</li>
                      <li>Collaborated to deliver features on time</li>
                      <li>
                        Optimized components for performance and responsiveness
                      </li>
                      <li>
                        Improved functionality and overall user experience
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="timeline-item reveal">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-date">Feb 2026 - Present</div>
                    <h4>Web Development Intern</h4>
                    <p className="timeline-company">ShadowFox</p>
                    <ul className="timeline-details">
                      <li>
                        Developed and maintained scalable web applications
                      </li>
                      <li>Partnered with teams to ship features</li>
                      <li>
                        Enhanced performance and optimized application
                        components
                      </li>
                      <li>Refined user interfaces for better experience</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="timeline-section">
              <h3>🎓 Education</h3>
              <div className="timeline">
                <div className="timeline-item reveal">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-date">2022 - 2026</div>
                    <h4>Bachelor's in Computer Science</h4>
                    <p className="timeline-company">
                      Bengal Institute of Technology
                    </p>
                    <p>CGPA: 7.67 - Honors</p>
                  </div>
                </div>

                <div className="timeline-item reveal">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-date">2025</div>
                    <h4>Advanced React Certification</h4>
                    <p className="timeline-company">Frontend Masters</p>
                    {/* <p>Completed with distinction</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="resume-download">
            <a href="https://drive.google.com/file/d/1oaabud5SnpQGN4Mxpz_84dWuZwItWFai/view?usp=sharing" className="btn-download" target="main">
              ↓ Download Full Resume
            </a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section reveal contact-section">
          <div className="section-header">
            <h2>
              Let's Work <span className="highlight">Together</span>
            </h2>
            <p className="section-subtitle">
              I'm always interested in hearing about new projects and
              opportunities
            </p>
          </div>

          <div className="contact-container">
            {/* Contact Info */}
            <div className="contact-info reveal">
              <div className="info-card">
                <div className="info-icon">📧</div>
                <h4>Email</h4>
                <p>
                  <a href="mailto:hello@Puskar Mandal.com">
                    hello@gmail.com
                  </a>
                </p>
              </div>
              <div className="info-card">
                <div className="info-icon">📱</div>
                <h4>Phone</h4>
                <p>
                  <a href="tel:+1234567890">+1 (234) 567-890</a>
                </p>
              </div>
              <div className="info-card">
                <div className="info-icon"><MapPin size={45} /></div>
                <h4>Location</h4>
                <p>Kolkata, India</p>
              </div>

              {/* Social Links */}
              <div className="social-links">
                <h4>Follow Me</h4>
                <div className="social-icons">
                  <a href="https://github.com/puskar2023" className="social-icon" title="GitHub">
                    <FaGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/puskarmandal/" className="social-icon" title="LinkedIn">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="social-icon" title="Twitter">
                    <FaTwitter />
                  </a>
                  <a href="mailto:hello@gmail.com" className="social-icon" title="Email">
                    <FaEnvelope />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              className="contact-form reveal"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Project inquiry"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows="6"
                  required
                ></textarea>
              </div>
              <button className="btn btn-submit" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Puskar Mandal. All rights reserved.</p>
      </footer>
    </div>
  );
}
