import React from 'react';
import { HeartPulse, Home, Users, Briefcase, Shield, ClipboardList } from 'lucide-react';
import { services, missionStatement, visionStatement, teamMembers } from '../data/mock';

const iconMap: Record<string, React.ComponentType<any>> = {
  'heart-pulse': HeartPulse,
  'home': Home,
  'users': Users,
  'briefcase': Briefcase,
  'shield': Shield,
  'clipboard-list': ClipboardList
};

const About: React.FC = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        {/* Image Gallery Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '4rem',
          borderRadius: '1rem',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '250px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1630835016331-1a9b60581820?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem'
          }}></div>
          <div style={{
            height: '250px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem'
          }}></div>
          <div style={{
            height: '250px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem'
          }}></div>
        </div>

        {/* Mission & Vision */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto 5rem',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--accent-green-200)',
            padding: '0.375rem 0.875rem',
            borderRadius: '2rem',
            fontSize: '0.75rem',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem'
          }}>
            Our Foundation
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '3rem' }}>
            Building Lives, Restoring Hope
          </h2>

          <div className="grid grid-2" style={{ textAlign: 'left', gap: '2rem' }}>
            <div className="card" style={{ background: 'var(--accent-blue-200)' }}>
              <h3 className="heading-3" style={{ marginBottom: '1rem' }}>
                {missionStatement.title}
              </h3>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                {missionStatement.content}
              </p>
            </div>

            <div className="card" style={{ background: 'var(--accent-orange-200)' }}>
              <h3 className="heading-3" style={{ marginBottom: '1rem' }}>
                {visionStatement.title}
              </h3>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                {visionStatement.content}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--accent-blue-200)',
            padding: '0.375rem 0.875rem',
            borderRadius: '2rem',
            fontSize: '0.75rem',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem'
          }}>
            What We Offer
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Comprehensive Recovery Support
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Our programs combine professional healthcare management with proven recovery methodologies
          </p>
        </div>

        <div className="grid grid-3">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div key={service.id} className="card">
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'var(--accent-green-200)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  <IconComponent size={24} color="var(--text-primary)" />
                </div>
                <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
                  {service.title}
                </h3>
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Team: React.FC = () => {
  return (
    <section id="team" className="section" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--accent-orange-200)',
            padding: '0.375rem 0.875rem',
            borderRadius: '2rem',
            fontSize: '0.75rem',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem'
          }}>
            Expert Care Team
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Healthcare-Guided Recovery
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Led by experienced nursing professionals specializing in addiction medicine
          </p>
        </div>

        {/* Team Images Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            height: '300px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1696774275274-4d314a960e07?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1.5rem',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              color: 'white'
            }}>
              <div style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                Comfortable Living
              </div>
              <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                Clean, peaceful bedrooms
              </div>
            </div>
          </div>
          <div style={{
            height: '300px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1.5rem',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              color: 'white'
            }}>
              <div style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                Community Spaces
              </div>
              <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                Welcoming common areas
              </div>
            </div>
          </div>
          <div style={{
            height: '300px',
            backgroundImage: 'url(https://images.unsplash.com/photo-1578496781307-30c2b531c05a?w=800&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '0.75rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1.5rem',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              color: 'white'
            }}>
              <div style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                Supportive Environment
              </div>
              <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                Family-like atmosphere
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {teamMembers.map((member) => (
            <div key={member.id} className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              background: 'var(--accent-grey-200)'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: 'white',
                fontSize: '2rem',
                fontWeight: '600'
              }}>
                <HeartPulse size={40} />
              </div>
              <h3 className="heading-2" style={{ marginBottom: '0.5rem' }}>
                {member.name}
              </h3>
              <p style={{
                fontFamily: "'SF Mono', 'Monaco', monospace",
                fontSize: '0.875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.025em',
                color: 'var(--text-muted)',
                marginBottom: '0.5rem'
              }}>
                {member.role}
              </p>
              <p style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: 'var(--text-primary)',
                marginBottom: '1rem'
              }}>
                {member.experience}
              </p>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { About, Services, Team };
