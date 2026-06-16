import React, { useState } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Ecosystem', href: '#ecosystem' },
  ];

  return (
    <header className="header" id="home">
      <div className="content-wrapper">
        <div className="header-container">
          <a href="#" className="logo" id="header-logo">
            <div className="logo-icon">
              <Cpu size={20} />
            </div>
            <span>ULTRAPRO</span>
          </a>

          {/* Desktop Nav */}
          <nav className="nav-links">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#footer" className="cta-button" id="header-cta">
            Contact Us
          </a>

          {/* Hamburger Menu Icon */}
          <button 
            className="hamburger" 
            onClick={toggleMobileMenu} 
            aria-label="Toggle Navigation Menu"
            id="mobile-hamburger-btn"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMobileMenu}></div>
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`} id="mobile-menu-drawer">
        <div className="mobile-nav-header">
          <a href="#" className="logo">
            <div className="logo-icon">
              <Cpu size={20} />
            </div>
            <span>ULTRAPRO</span>
          </a>
          <button 
            className="close-btn" 
            onClick={toggleMobileMenu} 
            aria-label="Close Navigation Menu"
            id="mobile-close-btn"
          >
            <X size={28} />
          </button>
        </div>
        <nav className="mobile-nav-links">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="mobile-nav-link"
              onClick={toggleMobileMenu}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#footer" 
            className="cta-button" 
            onClick={toggleMobileMenu}
            style={{ marginTop: '20px', width: '100%' }}
          >
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
}
