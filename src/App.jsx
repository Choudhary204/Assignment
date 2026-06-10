import { ArrowRight, CheckCircle2, Menu, Star, Zap, ShieldCheck, Smartphone } from 'lucide-react';
import { useState } from 'react';
import './styles.css';

const features = [
  {
    icon: <Zap />,
    title: 'Fast Performance',
    text: 'Optimized React components with smooth user interactions and clean layout structure.'
  },
  {
    icon: <ShieldCheck />,
    title: 'Reliable Design',
    text: 'Pixel-focused spacing, typography, colors, and reusable sections for better maintainability.'
  },
  {
    icon: <Smartphone />,
    title: 'Fully Responsive',
    text: 'Works properly on mobile, tablet, and desktop with flexible grids and adaptive spacing.'
  }
];

const steps = [
  'Understand design layout',
  'Create reusable components',
  'Add responsive styling',
  'Deploy live on Vercel'
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo">Design<span>Build</span></a>

      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Open menu">
        <Menu size={24} />
      </button>

      <nav className={open ? 'nav-links active' : 'nav-links'}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        <a href="#features" onClick={() => setOpen(false)}>Features</a>
        <a href="#process" onClick={() => setOpen(false)}>Process</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content fade-up">
        <p className="eyebrow">React Internship Assignment</p>
        <h1>Convert modern Figma designs into clean React webpages.</h1>
        <p className="hero-text">
          A responsive, animated, and component-based landing page built with React. The layout focuses on clean UI, strong spacing, and smooth user experience.
        </p>
        <div className="hero-actions">
          <a className="primary-btn" href="#features">View Features <ArrowRight size={18} /></a>
          <a className="secondary-btn" href="#process">How it works</a>
        </div>
      </div>

      <div className="hero-card float-card">
        <div className="card-top">
          <span></span><span></span><span></span>
        </div>
        <div className="preview-box large"></div>
        <div className="preview-row">
          <div className="preview-box small"></div>
          <div className="preview-box small"></div>
        </div>
        <div className="stats-card">
          <Star size={18} fill="currentColor" />
          <p><strong>95%</strong> responsive UI accuracy</p>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" id="features">
      <div className="section-heading fade-up">
        <p className="eyebrow">Features</p>
        <h2>Built with clean code and proper UI structure.</h2>
      </div>

      <div className="feature-grid">
        {features.map((item, index) => (
          <article className="feature-card fade-up" style={{ animationDelay: `${index * 0.12}s` }} key={item.title}>
            <div className="icon-wrap">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process section" id="process">
      <div className="process-left fade-up">
        <p className="eyebrow">Process</p>
        <h2>Simple development flow for a better final submission.</h2>
        <p>
          The project is separated into sections, uses reusable data arrays, and includes subtle animations for a polished result.
        </p>
      </div>

      <div className="timeline">
        {steps.map((step, index) => (
          <div className="timeline-item fade-up" style={{ animationDelay: `${index * 0.1}s` }} key={step}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta section" id="contact">
      <div className="cta-box fade-up">
        <h2>Ready for Vercel deployment</h2>
        <p>Responsive React project with hover effects, animations, reusable components, and clean styling.</p>
        <a className="primary-btn" href="#home">Back to top <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Made with React for internship assignment</p>
      <div>
        <CheckCircle2 size={16} /> Clean Code · Responsive · Animated
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Process />
      <Cta />
      <Footer />
    </main>
  );
}
