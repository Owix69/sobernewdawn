import React from 'react';
import { Heart, Users, Home } from 'lucide-react';

const Community: React.FC = () => {
  return (
    <section className="section" style={{ 
      background: 'var(--bg-page)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        {/* Community Hero Image */}
        <div style={{
          position: 'relative',
          borderRadius: '1rem',
          overflow: 'hidden',
          marginBottom: '4rem',
          height: '400px'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url(https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1600&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.6)'
          }}></div>
          
          <div style={{
            position: 'relative',
            zIndex: 1,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem',
            textAlign: 'center',
            color: 'white'
          }}>
            <div style={{ maxWidth: '700px' }}>
              <h2 className="heading-1" style={{ 
                color: 'white',
                marginBottom: '1.5rem',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)'
              }}>
                You Don't Have to Walk This Path Alone
              </h2>
              <p className="body-large" style={{ 
                color: 'white',
                opacity: 0.95
              }}>
                Join a supportive community dedicated to recovery, growth, and lasting change. 
                Together, we build strength, accountability, and hope for a brighter future.
              </p>
            </div>
          </div>
        </div>

        {/* Community Values */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--accent-green-200)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem'
            }}>
              <Heart size={32} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
              Compassionate Care
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
              Every individual deserves respect, dignity, and compassionate support on their recovery journey
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--accent-blue-200)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem'
            }}>
              <Users size={32} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
              Peer Connection
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
              Build meaningful relationships with others who understand your journey and support your goals
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--accent-orange-200)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem'
            }}>
              <Home size={32} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
              Safe Environment
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
              A secure, structured home where you can focus on healing without distractions or triggers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
