import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

function Counter({ endValue, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * endValue);
      setCount(currentValue);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [endValue, duration]);

  // Format numbers nicely with commas if large
  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return <span>{formatNumber(count)}{suffix}</span>;
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="content-wrapper">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="gradient-text">Pinnacle of Crypto Communities</span>
            </h1>
            <p className="hero-description">
              Embark on a Financial Revolution with Ultrapro Blockchain. Experience ultimate decentralization, lightning-fast transaction throughput, and a secure global network engineered for the next generation of digital finance.
            </p>
            <div className="hero-buttons">
              <a href="#footer" className="cta-button" id="hero-cta-contact">
                Contact Us
              </a>
              <a href="#solutions" className="cta-secondary" id="hero-cta-learn">
                Learn More <ArrowUpRight size={18} />
              </a>
            </div>
            
            <div className="hero-stats" id="community-stats-grid">
              <div className="stat-item" id="stat-tps">
                <div className="stat-value">
                  <Counter endValue={200000} suffix="+" />
                </div>
                <div className="stat-label">Transactions Per Second</div>
              </div>
              <div className="stat-item" id="stat-countries">
                <div className="stat-value">
                  <Counter endValue={36} suffix="+" />
                </div>
                <div className="stat-label">Countries Supported</div>
              </div>
              <div className="stat-item" id="stat-trades">
                <div className="stat-value">
                  <Counter endValue={1} suffix="M+" duration={1500} />
                </div>
                <div className="stat-label">Trades Per Day</div>
              </div>
            </div>
          </div>

          <div className="hero-image-container">
            <img 
              src="/hero_illustration.png" 
              alt="Ultrapro Crypto Hero Illustration" 
              className="hero-image"
              id="hero-illustration-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
