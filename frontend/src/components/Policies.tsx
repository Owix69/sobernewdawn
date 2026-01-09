import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { policyStatement, faqs } from '../data/mock';

const Policies: React.FC = () => {
  return (
    <section id="policies" className="section" style={{ background: 'var(--bg-section)' }}>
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
            House Guidelines
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            {policyStatement.title}
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            {policyStatement.content}
          </p>
        </div>

        <div className="grid grid-3">
          {policyStatement.keyPolicies.map((policy, index) => (
            <div key={index} className="card">
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'var(--text-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                {index + 1}
              </div>
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
                {policy.title}
              </h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                {policy.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section" style={{ background: 'var(--bg-page)' }}>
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
            Common Questions
          </div>
          
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>
            Frequently Asked Questions
          </h2>
          <p className="body-large max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Get answers to common questions about our sober living program
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              style={{
                background: 'var(--bg-card)',
                borderRadius: '0.75rem',
                marginBottom: '1rem',
                overflow: 'hidden',
                border: '1px solid var(--border-light)',
                transition: 'box-shadow 0.2s ease'
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <h3 className="heading-3" style={{ paddingRight: '1rem' }}>
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  style={{
                    flexShrink: 0,
                    transition: 'transform 0.3s ease',
                    transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}
                />
              </button>
              
              <div
                style={{
                  maxHeight: openIndex === index ? '500px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease'
                }}
              >
                <div style={{ padding: '0 1.25rem 1.25rem' }}>
                  <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Policies, FAQ };
