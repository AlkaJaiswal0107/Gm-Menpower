import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { publicAPI } from '../utils/apiService';

const landingCss = `
  .gw-landing-page {
    --navy-blue: #0A3663;
    --light-blue: #1C6EA4;
    --orange: #FF7F11;
    --orange-hover: #E06900;
    --light-bg: #F4F7FA;
    --dark-text: #222222;
    --white: #FFFFFF;
    font-family: 'Poppins', sans-serif;
    color: var(--dark-text);
    line-height: 1.6;
    background-color: var(--white);
    min-height: 100vh;
  }

  .gw-landing-page * {
    box-sizing: border-box;
  }

  .gw-landing-page header {
    background-color: var(--white);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    position: fixed;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 1000;
  }

  .gw-landing-page .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0.8rem 2rem;
  }

  .gw-landing-page .brand-logo {
    display: flex;
    align-items: center;
    text-decoration: none;
  }

  .gw-landing-page .brand-logo img {
    height: 120px;
    width: auto;
    object-fit: contain;
  }

  .gw-landing-page .nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
    align-items: center;
    margin: 0;
    padding: 0;
  }

  .gw-landing-page .nav-links a {
    text-decoration: none;
    color: var(--navy-blue);
    font-weight: 600;
    transition: color 0.3s ease;
  }

  .gw-landing-page .nav-links a:hover {
    color: var(--orange);
  }

  .gw-landing-page .btn-nav {
    background-color: var(--orange);
    color: var(--white) !important;
    padding: 0.5rem 1.2rem;
    border-radius: 5px;
    transition: background 0.3s ease !important;
  }

  .gw-landing-page .btn-nav:hover {
    background-color: var(--orange-hover) !important;
  }

  .gw-landing-page .btn-login {
    border: 2px solid var(--navy-blue);
    color: var(--navy-blue) !important;
    padding: 0.4rem 1.1rem;
    border-radius: 5px;
    transition: background 0.3s ease, color 0.3s ease !important;
  }

  .gw-landing-page .btn-login:hover {
    background-color: var(--navy-blue);
    color: var(--white) !important;
  }

  .gw-landing-page .hero {
    background: linear-gradient(135deg, var(--navy-blue) 0%, var(--light-blue) 100%);
    color: var(--white);
    padding: 9rem 2rem 5rem;
  }

  .gw-landing-page .hero-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
    flex-wrap: wrap;
  }

  .gw-landing-page .hero-content {
    flex: 1;
    min-width: 320px;
  }

  .gw-landing-page .hero h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
    font-weight: 700;
    line-height: 1.2;
    color: var(--white);
  }

  .gw-landing-page .hero p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }

  .gw-landing-page .hero-buttons {
    display: flex;
    gap: 1rem;
  }

  .gw-landing-page .hero-logo-display {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 280px;
  }

  .gw-landing-page .hero-logo-display img {
    max-width: 100%;
    height: auto;
    max-height: 320px;
    filter: drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.25));
  }

  .gw-landing-page .btn-primary {
    display: inline-block;
    background-color: var(--orange);
    color: var(--white);
    padding: 0.8rem 2rem;
    text-decoration: none;
    font-weight: 600;
    border-radius: 5px;
    transition: background 0.3s;
  }

  .gw-landing-page .btn-primary:hover {
    background-color: var(--orange-hover);
  }

  .gw-landing-page .btn-secondary {
    display: inline-block;
    border: 2px solid var(--white);
    color: var(--white);
    padding: 0.8rem 2rem;
    text-decoration: none;
    font-weight: 600;
    border-radius: 5px;
    transition: background 0.3s, color 0.3s;
  }

  .gw-landing-page .btn-secondary:hover {
    background-color: var(--white);
    color: var(--navy-blue);
  }

  .gw-landing-page .services {
    padding: 5rem 2rem;
    background-color: var(--light-bg);
    text-align: center;
  }

  .gw-landing-page .section-title {
    font-size: 2.2rem;
    color: var(--navy-blue);
    margin-bottom: 0.5rem;
    font-weight: 700;
  }

  .gw-landing-page .section-subtitle {
    color: #666;
    margin-bottom: 3rem;
  }

  .gw-landing-page .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .gw-landing-page .service-card {
    background: var(--white);
    padding: 2.5rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    border-top: 4px solid var(--orange);
    transition: transform 0.3s ease;
  }

  .gw-landing-page .service-card:hover {
    transform: translateY(-5px);
  }

  .gw-landing-page .service-card h3 {
    color: var(--navy-blue);
    margin-bottom: 1rem;
    font-weight: 700;
  }

  .gw-landing-page .about {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 3rem;
    flex-wrap: wrap;
  }

  .gw-landing-page .about-text {
    flex: 1;
    min-width: 300px;
  }

  .gw-landing-page .about-text h2 {
    color: var(--navy-blue);
    font-size: 2.2rem;
    margin-bottom: 1rem;
    font-weight: 700;
  }

  .gw-landing-page .about-text p {
    margin-bottom: 1.5rem;
    color: #555;
  }

  .gw-landing-page .contact {
    background-color: var(--navy-blue);
    color: var(--white);
    padding: 5rem 2rem;
    text-align: center;
  }

  .gw-landing-page .contact-form {
    max-width: 600px;
    margin: 2rem auto 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .gw-landing-page .contact-form input,
  .gw-landing-page .contact-form textarea {
    padding: 0.8rem 1rem;
    border-radius: 5px;
    border: none;
    outline: none;
    font-size: 1rem;
    width: 100%;
    color: var(--dark-text);
    background-color: var(--white);
  }

  .gw-landing-page .contact-form button {
    background-color: var(--orange);
    color: var(--white);
    border: none;
    padding: 1rem;
    font-weight: 600;
    font-size: 1rem;
    border-radius: 5px;
    cursor: pointer;
    transition: background 0.3s;
  }

  .gw-landing-page .contact-form button:hover {
    background-color: var(--orange-hover);
  }

  .gw-landing-page footer {
    background-color: #062343;
    color: #aaa;
    text-align: center;
    padding: 1.5rem 1rem;
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    .gw-landing-page .navbar {
      flex-direction: column;
      gap: 1rem;
    }

    .gw-landing-page .nav-links {
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
    }

    .gw-landing-page .hero-container {
      text-align: center;
    }

    .gw-landing-page .hero h1 {
      font-size: 2.2rem;
    }

    .gw-landing-page .hero-buttons {
      justify-content: center;
      flex-direction: column;
    }
  }
`;

export default function LandingPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    try {
      await publicAPI.contactInquiry(form);
      setStatusMsg('Thank you! Your inquiry has been sent.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatusMsg('Could not send message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gw-landing-page">
      <style>{landingCss}</style>

      <header>
        <nav className="navbar">
          <a href="#home" className="brand-logo">
            <img src="/landing/logo.png" alt="GW Manpower Logo" />
          </a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact" className="btn-nav">Get Started</a></li>
            <li><Link to="/login" className="btn-login">Portal Login</Link></li>
          </ul>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <h1>Connecting Talent to Opportunity</h1>
            <p>Empowering workforce growth and providing reliable staffing solutions tailored to your industry needs.</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">Hire Workforce</a>
              <a href="#services" className="btn-secondary">Explore Services</a>
            </div>
          </div>
          <div className="hero-logo-display">
            <img src="/landing/logo.png" alt="GW Manpower Logo Graphic" />
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Delivering high-quality manpower and recruitment solutions</p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Technical &amp; Skilled Staffing</h3>
            <p>Connecting skilled technicians, engineers, and specialists to power your technical projects.</p>
          </div>
          <div className="service-card">
            <h3>Industrial Workforce</h3>
            <p>Providing reliable labor for manufacturing, logistics, maintenance, construction, and plant operations.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-text">
          <h2>Why Choose GW Manpower?</h2>
          <p>At GW Manpower, we specialize in bridging the gap between talent and growth. With a commitment to efficiency, integrity, and safety, we provide companies with qualified personnel who drive long-term productivity.</p>
          <p>Whether you need short-term staffing or permanent workforce integration, our network guarantees dependable talent whenever you need it.</p>
          <a href="#contact" className="btn-primary">Partner With Us</a>
        </div>
      </section>

      <section className="contact" id="contact">
        <h2 className="section-title" style={{ color: '#fff' }}>Get In Touch</h2>
        <p>Ready to build your team or find your next opportunity? Send us a message.</p>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Phone Number (Optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <textarea
            rows={4}
            placeholder="Tell us about your manpower requirements..."
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
          {statusMsg && <p style={{ marginTop: '0.5rem', color: '#FFD8A8', fontWeight: 600 }}>{statusMsg}</p>}
        </form>
      </section>

      <footer>
        <p>&copy; 2026 GW Manpower and Recruitment Agency Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
