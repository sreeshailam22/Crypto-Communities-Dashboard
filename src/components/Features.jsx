import React from 'react';
import { Compass, Target, Heart, ShieldCheck } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: <Compass size={28} />,
      title: 'Vision',
      description: 'To create an inclusive, open-source decentralized ecosystem that empowers individuals and redefines global financial freedom.',
      id: 'feature-vision'
    },
    {
      icon: <Target size={28} />,
      title: 'Mission',
      description: 'Pioneering highly secure, scalable, and low-cost transaction channels to bridge classical finance with the Web3 future.',
      id: 'feature-mission'
    },
    {
      icon: <Heart size={28} />,
      title: 'Values',
      description: 'Anchored in integrity, absolute transparency, user sovereignty, and community-centric development.',
      id: 'feature-values'
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Security',
      description: 'Advanced multi-layered cryptographic safeguards, real-time node validation, and continuous smart contract auditing.',
      id: 'feature-security'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="content-wrapper">
        <div className="section-header">
          <span className="subtitle">Core Pillars</span>
          <h2>Empowering Decentralization</h2>
        </div>
        
        <div className="features-grid" id="features-cards-grid">
          {featureList.map((feat) => (
            <div key={feat.title} className="feature-card" id={feat.id}>
              <div className="feature-icon">
                {feat.icon}
              </div>
              <h3 className="feature-title">{feat.title}</h3>
              <p className="feature-description">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
