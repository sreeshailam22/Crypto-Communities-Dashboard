import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Cpu } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    alert(`Thank you for subscribing with: ${newsletterEmail}! Welcome to the Ultrapro newsletter.`);
    setNewsletterEmail('');
  };

  return (
    <footer className="footer" id="footer">
      <div className="content-wrapper">
        <div className="footer-grid">
          <div className="footer-info">
            <a href="#" className="logo" style={{ marginBottom: '20px' }} id="footer-logo">
              <div className="logo-icon">
                <Cpu size={20} />
              </div>
              <span>ULTRAPRO</span>
            </a>
            <p>
              Pioneering decentralized blockchain infrastructure and empowering global communities to build the open-source future of finance.
            </p>
            <div className="social-links" id="footer-social-links">
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Telegram"><Send size={18} /></a>
              <a href="#" className="social-icon" aria-label="Discord"><MessageSquare size={18} /></a>
              <a href="#" className="social-icon" aria-label="Github">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                  <path d="M9 18c-4.51 2-5-2-7-2"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#solutions">Solutions</a></li>
              <li><a href="#ecosystem">Ecosystem</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Get in Touch</h4>
            <div className="footer-contact-item" id="contact-email">
              <Mail size={16} />
              <span>support@ultrapro.io</span>
            </div>
            <div className="footer-contact-item" id="contact-phone">
              <Phone size={16} />
              <span>+1 (555) 987-6543</span>
            </div>
            <div className="footer-contact-item" id="contact-location">
              <MapPin size={16} />
              <span>Zug, Switzerland</span>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Stay Updated</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Subscribe to get the latest product launches and community stats.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }} id="newsletter-form">
              <input
                type="email"
                placeholder="Enter email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '30px',
                  padding: '10px 16px',
                  color: '#fff',
                  fontSize: '14px',
                  outline: 'none',
                  flexGrow: 1,
                  fontFamily: 'var(--font-sans)',
                }}
                required
                id="newsletter-email-input"
              />
              <button
                type="submit"
                className="cta-button"
                style={{ padding: '10px 16px', borderRadius: '50%', width: '40px', height: '40px', flexShrink: 0 }}
                aria-label="Subscribe"
                id="newsletter-submit-btn"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ultrapro Blockchain. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
