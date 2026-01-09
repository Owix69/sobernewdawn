import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { siteInfo, mockContactSubmit } from '../data/mock';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await mockContactSubmit(formData);
      toast.success(response.message);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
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
            Get In Touch
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Start Your Journey Today
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Reach out to learn more about our program and how we can support your recovery
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {/* Contact Info */}
          <div>
            <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>
              Contact Information
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ background: 'var(--accent-blue-200)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Phone size={20} color="var(--text-primary)" />
                  </div>
                  <div>
                    <div className="caption" style={{ marginBottom: '0.25rem' }}>
                      Phone
                    </div>
                    <a href={`tel:${siteInfo.phone}`} style={{
                      fontSize: '1rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      textDecoration: 'none'
                    }}>
                      {siteInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="card" style={{ background: 'var(--accent-orange-200)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Mail size={20} color="var(--text-primary)" />
                  </div>
                  <div>
                    <div className="caption" style={{ marginBottom: '0.25rem' }}>
                      Email
                    </div>
                    <a href={`mailto:${siteInfo.email}`} style={{
                      fontSize: '1rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      wordBreak: 'break-all'
                    }}>
                      {siteInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="card" style={{ background: 'var(--accent-green-200)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <MapPin size={20} color="var(--text-primary)" />
                  </div>
                  <div>
                    <div className="caption" style={{ marginBottom: '0.25rem' }}>
                      Address
                    </div>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      lineHeight: '1.5'
                    }}>
                      {siteInfo.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ marginTop: '1.5rem', background: 'var(--accent-grey-200)' }}>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                <strong>Office Hours:</strong><br />
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed<br />
                <br />
                <em>24/7 emergency support available for residents</em>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>
              Send Us a Message
            </h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label htmlFor="name" className="body-small" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border-input)',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    background: 'white',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--border-input-focus)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
                />
              </div>

              <div>
                <label htmlFor="email" className="body-small" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border-input)',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    background: 'white',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--border-input-focus)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
                />
              </div>

              <div>
                <label htmlFor="phone" className="body-small" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border-input)',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    background: 'white',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--border-input-focus)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
                />
              </div>

              <div>
                <label htmlFor="message" className="body-small" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--border-input)',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    background: 'white',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--border-input-focus)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-input)'}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{
                  width: '100%',
                  gap: '0.5rem',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
