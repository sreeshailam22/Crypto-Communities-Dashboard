import React from 'react';
import { Coins, TrendingUp, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Ecosystem() {
  const ecoComponents = [
    {
      icon: <Coins size={36} style={{ color: 'var(--accent-gold)' }} />,
      title: 'Protoken',
      description: 'The utility token powering the entire Ultrapro ecosystem. Seamless gas fee payments, automated smart contract execution, and direct governance votes.',
      link: '#',
      id: 'eco-protoken'
    },
    {
      icon: <TrendingUp size={36} style={{ color: 'var(--accent-gold)' }} />,
      title: 'Stake UPRO',
      description: 'Yield generation built for long-term visionaries. Lock your UPRO assets and secure the network to earn competitive APY rewards paid out in real-time.',
      link: '#',
      id: 'eco-stake'
    },
    {
      icon: <ShoppingBag size={36} style={{ color: 'var(--accent-gold)' }} />,
      title: 'UPRO Bazaar',
      description: 'A decentralized peer-to-peer commerce gateway. Trade everyday goods, digital services, and premium hardware keys using secure UPRO smart-locking contracts.',
      link: '#',
      id: 'eco-bazaar'
    }
  ];

  return (
    <section className="ecosystem" id="ecosystem">
      <div className="content-wrapper">
        <div className="section-header">
          <span className="subtitle" style={{ color: 'var(--accent-gold)' }}>Web3 Hub</span>
          <h2>Ecosystem Infrastructure</h2>
        </div>

        <div className="ecosystem-grid" id="ecosystem-cards-grid">
          {ecoComponents.map((item) => (
            <div key={item.title} className="ecosystem-card" id={item.id}>
              <div className="ecosystem-illustration">
                <div className="eco-pulse"></div>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a 
                href={item.link} 
                className="ecosystem-link"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Accessing ${item.title} portal...`);
                }}
                id={`link-${item.title.toLowerCase().replace(' ', '-')}`}
              >
                Access Portal <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
