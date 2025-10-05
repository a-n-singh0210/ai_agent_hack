import React, { useState } from 'react';

const UpgradeNow = ({ navigateTo }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  
  const handleGoBack = () => {
    navigateTo('dashboard');
  };
  
  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$9.99',
      period: 'month',
      features: [
        '10GB Storage',
        'Up to 5 Projects',
        'Basic Analytics',
        'Email Support'
      ],
      popular: false,
      color: '#4299e1'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$19.99',
      period: 'month',
      features: [
        '50GB Storage',
        'Up to 20 Projects',
        'Advanced Analytics',
        'Priority Support',
        'Team Collaboration'
      ],
      popular: true,
      color: '#7c3aed'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$49.99',
      period: 'month',
      features: [
        'Unlimited Storage',
        'Unlimited Projects',
        'Custom Analytics',
        '24/7 Support',
        'Advanced Security',
        'API Access'
      ],
      popular: false,
      color: '#38a169'
    }
  ];

  return (
    <div style={{ 
      fontFamily: 'Poppins, Arial, sans-serif', 
      backgroundColor: '#f0f5ff', 
      minHeight: '100vh', 
      padding: '20px',
      backgroundImage: 'linear-gradient(135deg, #f0f5ff 0%, #e6f0ff 100%)'
    }}>
      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)', 
        padding: '40px',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <header style={{ 
          textAlign: 'center', 
          marginBottom: '40px',
          borderBottom: '1px solid #eaeaea',
          paddingBottom: '20px',
          position: 'relative'
        }}>
          <button 
            onClick={handleGoBack}
            style={{
              position: 'absolute',
              left: 0,
              top: '10px',
              backgroundColor: 'transparent',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              color: '#4a6cf7',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              padding: '5px 0'
            }}
          >
            ← Back to Dashboard
          </button>
          
          <h1 style={{ 
            color: '#2d3748', 
            fontSize: '32px', 
            margin: '0 0 10px 0', 
            fontWeight: 'bold',
            background: 'linear-gradient(90deg, #4a6cf7, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Choose Your Plan</h1>
          <p style={{ color: '#4a5568', fontSize: '18px', margin: 0 }}>
            Select the perfect plan for your needs
          </p>
        </header>

        {/* Plans Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '30px', 
          marginBottom: '40px' 
        }}>
          {plans.map(plan => (
            <div 
              key={plan.id}
              style={{ 
                padding: '30px', 
                border: `2px solid ${selectedPlan === plan.id ? plan.color : '#edf2f7'}`, 
                borderRadius: '16px',
                boxShadow: selectedPlan === plan.id ? `0 8px 20px rgba(0,0,0,0.1)` : '0 4px 12px rgba(0,0,0,0.03)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                backgroundColor: selectedPlan === plan.id ? `${plan.color}10` : 'white',
                transform: selectedPlan === plan.id ? 'translateY(-5px)' : 'translateY(0)'
              }}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '20px',
                  backgroundColor: plan.color,
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  padding: '5px 15px',
                  borderRadius: '20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                  Most Popular
                </div>
              )}
              
              <h2 style={{ 
                color: plan.color, 
                fontSize: '24px', 
                margin: '0 0 5px 0', 
                fontWeight: '600' 
              }}>
                {plan.name}
              </h2>
              
              <div style={{ marginBottom: '20px' }}>
                <span style={{ 
                  fontSize: '36px', 
                  fontWeight: 'bold', 
                  color: '#2d3748' 
                }}>
                  {plan.price}
                </span>
                <span style={{ 
                  fontSize: '16px', 
                  color: '#718096',
                  marginLeft: '5px'
                }}>
                  /{plan.period}
                </span>
              </div>
              
              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                margin: '0 0 30px 0' 
              }}>
                {plan.features.map((feature, index) => (
                  <li 
                    key={index}
                    style={{ 
                      padding: '10px 0', 
                      color: '#4a5568',
                      borderBottom: index < plan.features.length - 1 ? '1px solid #edf2f7' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <span style={{ 
                      color: plan.color, 
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div style={{ textAlign: 'center' }}>
                <button
                  style={{
                    backgroundColor: selectedPlan === plan.id ? plan.color : 'white',
                    color: selectedPlan === plan.id ? 'white' : plan.color,
                    border: `2px solid ${plan.color}`,
                    padding: '12px 0',
                    width: '100%',
                    borderRadius: '10px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontWeight: 'bold',
                    boxShadow: selectedPlan === plan.id ? `0 4px 12px ${plan.color}40` : 'none',
                  }}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Checkout Button */}
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            style={{
              backgroundColor: '#7c3aed',
              color: 'white',
              border: 'none',
              padding: '16px 40px',
              borderRadius: '10px',
              fontSize: '18px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.2)',
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#6b21a8';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(124, 58, 237, 0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#7c3aed';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(124, 58, 237, 0.2)';
            }}
          >
            Proceed to Checkout
          </button>
        </div>
        
        {/* Guarantee */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#f7fafc',
          borderRadius: '12px',
          border: '1px solid #edf2f7'
        }}>
          <p style={{ 
            color: '#4a5568', 
            margin: 0,
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '24px' }}>🛡️</span>
            <span><strong>30-day money-back guarantee</strong> - Try risk-free with full access to all features</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpgradeNow;