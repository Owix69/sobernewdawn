import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteInfo } from '../data/mock';

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer style={{
      background: 'var(--text-primary)',
      color: 'white',
      padding: '3rem 0 1.5rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                fontWeight: '600',
                fontSize: '1.25rem'
              }}>
                N
              </div>
              <span style={{ fontSize: '1.125rem', fontWeight: '600' }}>
                {siteInfo.name}
              </span>
            </div>
            <p style={{ 
              fontSize: '0.875rem', 
              lineHeight: '1.6',
              opacity: '0.8',
              marginTop: '0.5rem'
            }}>
              {siteInfo.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '1rem',
              letterSpacing: '0.025em'
            }}>
              Quick Links
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button onClick={() => scrollToSection('about')} className="footer-link">About Us</button>
              <button onClick={() => scrollToSection('services')} className="footer-link">Services</button>
              <button onClick={() => scrollToSection('team')} className="footer-link">Our Team</button>
              <button onClick={() => scrollToSection('policies')} className="footer-link">Policies</button>
              <button onClick={() => scrollToSection('faq')} className="footer-link">FAQ</button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '1rem',
              letterSpacing: '0.025em'
            }}>
              Contact Us
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={16} />
                <a href={`tel:${siteInfo.phone}`} className="footer-link">
                  {siteInfo.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={16} />
                <a href={`mailto:${siteInfo.email}`} className="footer-link">
                  {siteInfo.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <MapPin size={16} style={{ marginTop: '0.25rem' }} />
                <span style={{ fontSize: '0.875rem', opacity: '0.8' }}>
                  {siteInfo.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.5rem',
          textAlign: 'center'
        }}>
          <p style={{ 
            fontSize: '0.875rem', 
            opacity: '0.7' 
          }}>
            © {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx="true">{`
        .footer-link {
          background: none;
          border: none;
          color: white;
          text-decoration: none;
          font-size: 0.875rem;
          opacity: 0.8;
          cursor: pointer;
          text-align: left;
          padding: 0;
          transition: opacity 0.2s ease;
        }

        .footer-link:hover {
          opacity: 1;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
