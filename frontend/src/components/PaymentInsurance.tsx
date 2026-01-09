import React from 'react';
import { CreditCard, Heart, Shield, DollarSign, CheckCircle } from 'lucide-react';

const PaymentInsurance: React.FC = () => {
  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "Aetna",
    "Cigna",
    "UnitedHealthcare",
    "Humana",
    "Medicare",
    "Medicaid",
    "VA Benefits"
  ];

  return (
    <section id="payment" className="section" style={{ background: 'var(--bg-section)' }}>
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
            Payment Options
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Flexible Payment & Insurance Options
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            We work with most major insurance providers and offer flexible payment plans to make recovery accessible
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Insurance Accepted */}
          <div className="card" style={{ background: 'var(--accent-blue-200)', padding: '2rem' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem'
            }}>
              <Shield size={28} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '1rem' }}>
              Insurance Accepted
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              We accept most major insurance plans. Our team will verify your benefits and help maximize coverage.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Verify Benefits →
            </button>
          </div>

          {/* Private Pay */}
          <div className="card" style={{ background: 'var(--accent-green-200)', padding: '2rem' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem'
            }}>
              <DollarSign size={28} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '1rem' }}>
              Private Pay Options
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Flexible payment plans available. We offer competitive rates and work with you to create an affordable payment structure.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Discuss Payment Plans →
            </button>
          </div>

          {/* VA Benefits */}
          <div className="card" style={{ background: 'var(--accent-orange-200)', padding: '2rem' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem'
            }}>
              <Heart size={28} color="var(--text-primary)" />
            </div>
            <h3 className="heading-3" style={{ marginBottom: '1rem' }}>
              VA Benefits Welcome
            </h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              We proudly work with veterans and accept VA benefits. Our staff can help navigate your VA coverage options.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Learn About VA Options →
            </button>
          </div>
        </div>

        {/* Insurance Providers List */}
        <div className="card" style={{ padding: '2.5rem', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <CheckCircle size={32} color="var(--text-primary)" />
            <h3 className="heading-2">
              Insurance Providers We Work With
            </h3>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {insuranceProviders.map((provider, index) => (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: 'var(--bg-section)',
                  borderRadius: '0.5rem'
                }}
              >
                <CheckCircle size={18} color="#22c55e" />
                <span style={{ fontSize: '0.9375rem', fontWeight: '500' }}>
                  {provider}
                </span>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'var(--accent-grey-200)',
            borderRadius: '0.75rem',
            textAlign: 'center'
          }}>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              <strong>Don't see your insurance?</strong> Contact us today. We work with many additional providers and can help verify your specific coverage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentInsurance;
