import React, { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { siteInfo } from '../data/mock';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="header-nav">
      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: '100%',
        maxWidth: '1280px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'var(--text-primary)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '600',
            fontSize: '1.25rem'
          }}>
            N
          </div>
          <span style={{ 
            fontSize: '1.125rem', 
            fontWeight: '600',
            color: 'var(--text-primary)'
          }}>
            New Dawn Pathways
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ 
          display: 'flex', 
          gap: '2rem', 
          alignItems: 'center',
        }} className="desktop-nav">
          <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
          <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
          <button onClick={() => scrollToSection('team')} className="nav-link">Our Team</button>
          <button onClick={() => scrollToSection('policies')} className="nav-link">Policies</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">
            Contact Us
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection('about')} className="mobile-nav-link">About</button>
          <button onClick={() => scrollToSection('services')} className="mobile-nav-link">Services</button>
          <button onClick={() => scrollToSection('team')} className="mobile-nav-link">Our Team</button>
          <button onClick={() => scrollToSection('policies')} className="mobile-nav-link">Policies</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary" style={{ width: '100%' }}>
            Contact Us
          </button>
        </div>
      )}

      <style jsx="true">{`
        .header-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 999;
          height: 80px;
          background: var(--bg-overlay);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-light);
        }

        .nav-link {
          background: none;
          border: none;
          color: var(--text-primary);
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.5rem 0;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-secondary);
        }

        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-button {
            display: block;
          }

          .mobile-menu {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 1.5rem;
            background: var(--bg-overlay);
            border-top: 1px solid var(--border-light);
          }

          .mobile-nav-link {
            background: none;
            border: none;
            color: var(--text-primary);
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            padding: 0.75rem;
            text-align: left;
            transition: background 0.2s ease;
          }

          .mobile-nav-link:hover {
            background: var(--bg-section);
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
