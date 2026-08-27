const BENEFITS = [
  { icon: '🔒', title: 'Secure Payments', desc: '100% Secure & Safe' },
  { icon: '↩', title: 'Easy Returns', desc: '7-Day Return Policy' },
  { icon: '🛡', title: 'Trusted Retailers', desc: 'Verified & Genuine' },
  { icon: '🚚', title: 'Fast Delivery', desc: 'On Time, Every Time' },
];

export default function BenefitsBar() {
  return (
    <footer className="benefits-bar" role="contentinfo" aria-label="Benefits">
      {BENEFITS.map(b => (
        <div key={b.title} className="benefit">
          <span className="benefit-icon" aria-hidden="true">{b.icon}</span>
          <div className="benefit-text">
            <strong>{b.title}</strong>
            <span>{b.desc}</span>
          </div>
        </div>
      ))}
    </footer>
  );
}
