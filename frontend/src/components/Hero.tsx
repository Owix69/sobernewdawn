import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section style={{
      background: 'var(--gradient-hero-warm)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '8rem 1.2rem 5rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Image Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.12,
        zIndex: 0
      }}></div>
      
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Announcement Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255, 255, 255, 0.4)',
          borderRadius: '2rem',
          padding: '0.5rem 1rem',
          marginBottom: '2rem',
          fontFamily: "'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace",
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.025em',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#22c55e'
          }}></span>
          Healthcare-Managed Recovery
        </div>

        {/* Hero Title */}
        <h1 className="heading-hero" style={{ marginBottom: '1.5rem' }}>
          A New Beginning,
          <br />
          A Brighter Tomorrow
        </h1>

        {/* Subtitle */}
        <p className="body-large" style={{
          maxWidth: '600px',
          margin: '0 auto 2.5rem',
          color: 'var(--text-secondary)'
        }}>
          New Dawn Pathways provides a safe, structured, and supportive sober living environment guided by experienced healthcare professionals committed to your recovery journey.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button onClick={scrollToContact} className="btn-primary" style={{ gap: '0.5rem' }}>
            Get Started <ArrowRight size={16} />
          </button>
          <button onClick={() => {
            const element = document.getElementById('about');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }} className="btn-secondary">
            Learn More
          </button>
        </div>

        {/* Trust Indicators */}
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.3)',
          borderRadius: '1rem',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          border: '1px solid rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                35+
              </div>
              <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Years Combined Experience
              </div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                24/7
              </div>
              <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Healthcare Oversight
              </div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                100%
              </div>
              <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Commitment to Recovery
              </div>
            </div>
          </div>
        </div>

        {/* Veterans Section */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'var(--accent-blue-200)',
          borderRadius: '1rem',
          border: '2px solid rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          <Shield size={32} color="var(--text-primary)" strokeWidth={2} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: '600', fontSize: '1.125rem', marginBottom: '0.25rem' }}>
              Proudly Supporting Our Veterans
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              We honor those who served and provide specialized support for veterans in recovery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
