import { useState } from 'react'
import heroImg from '../assets/rizve.jpg'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="header" id="home">
      <nav className="navbar">
        <a className="brand" href="#home">
          Rizve Hasan
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-backdrop" onClick={() => setIsMenuOpen(false)} />
        <div className="mobile-drawer-panel">
          <button className="drawer-close" type="button" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
            ×
          </button>
          <div className="drawer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Data Center Engineer · Full-Stack Developer · Oslo, Norway</p>
          <h1>Rizve Hasan</h1>
          <p className="hero-text">
            Data center engineer at Dell Technologies and founder of VevKraft, with an MSc in
            Informatics from the University of Oslo. I support server, storage and network
            infrastructure on-site, and build accessible web applications with React and
            TypeScript, cloud services and applied AI.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary hero-cta" href="#contact">
              Get in touch
            </a>
            <a className="btn btn-secondary hero-cta" href="/Rizve_Hasan_CV.pdf" target="_blank" rel="noreferrer">
              View CV
            </a>
          </div>
        </div>

        <div className="hero-card">
          <img src={heroImg} alt="Rizve Hasan" />
          <div className="card-content">
            <p className="card-label">What I do</p>
            <h2>From racks to cloud</h2>
            <p>Data center operations, modern web development, cloud solutions, AI integration, and accessible digital experiences.</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
