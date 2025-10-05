import React, { useState } from 'react';

const ScheduleDemo = ({ navigateTo }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    date: '',
    time: '',
    notes: ''
  });
  
  const handleGoBack = () => {
    navigateTo('dashboard');
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Demo scheduled for ${formData.date} at ${formData.time}. We'll contact you at ${formData.email}`);
    // In a real app, this would send the data to a backend
  };

  return (
    <div style={{ 
      fontFamily: 'Poppins, Arial, sans-serif', 
      backgroundColor: '#f0f5ff', 
      minHeight: '100vh', 
      padding: '20px',
      backgroundImage: 'linear-gradient(135deg, #f0f5ff 0%, #e6f0ff 100%)'
    }}>
      <div style={{ 
        maxWidth: '900px', 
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
          }}>📅 Schedule a Demo</h1>
          <p style={{ color: '#4a5568', fontSize: '18px', margin: 0 }}>
            Let us show you how our premium features can help your workflow
          </p>
        </header>
        
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '25px',
            marginBottom: '30px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#2d3748',
                fontSize: '16px'
              }}>
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '2px solid #e2e8f0',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#2d3748',
                fontSize: '16px'
              }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '2px solid #e2e8f0',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="john@example.com"
              />
            </div>
            
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#2d3748',
                fontSize: '16px'
              }}>
                Company Name
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '2px solid #e2e8f0',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                placeholder="Acme Inc."
              />
            </div>
            
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#2d3748',
                fontSize: '16px'
              }}>
                Preferred Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '2px solid #e2e8f0',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
            
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#2d3748',
                fontSize: '16px'
              }}>
                Preferred Time
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '2px solid #e2e8f0',
                  fontSize: '16px',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  boxSizing: 'border-box',
                  appearance: 'none',
                  backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 16px top 50%',
                  backgroundSize: '12px auto',
                  backgroundColor: 'white'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              >
                <option value="">Select a time</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
              </select>
            </div>
          </div>
          
          <div style={{ marginBottom: '30px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '16px'
            }}>
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: '10px',
                border: '2px solid #e2e8f0',
                fontSize: '16px',
                transition: 'all 0.2s ease',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              placeholder="Tell us about your specific needs or questions..."
            />
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <button
              type="submit"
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
              Schedule My Demo
            </button>
          </div>
        </form>
        
        {/* Features Preview */}
        <div style={{ 
          marginTop: '50px',
          padding: '30px',
          backgroundColor: '#f7fafc',
          borderRadius: '16px',
          border: '1px solid #edf2f7'
        }}>
          <h3 style={{ 
            color: '#2d3748', 
            fontSize: '20px', 
            margin: '0 0 20px 0',
            textAlign: 'center',
            fontWeight: '600'
          }}>
            What You'll See in the Demo
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px'
          }}>
            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}>
              <div style={{ 
                fontSize: '32px',
                marginBottom: '10px'
              }}>
                🔄
              </div>
              <h4 style={{ 
                color: '#2d3748', 
                margin: '0 0 10px 0',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                Workflow Automation
              </h4>
              <p style={{ 
                color: '#718096', 
                margin: 0,
                fontSize: '14px'
              }}>
                Save time with smart automation features
              </p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}>
              <div style={{ 
                fontSize: '32px',
                marginBottom: '10px'
              }}>
                👥
              </div>
              <h4 style={{ 
                color: '#2d3748', 
                margin: '0 0 10px 0',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                Team Collaboration
              </h4>
              <p style={{ 
                color: '#718096', 
                margin: 0,
                fontSize: '14px'
              }}>
                Work together seamlessly with your team
              </p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}>
              <div style={{ 
                fontSize: '32px',
                marginBottom: '10px'
              }}>
                📊
              </div>
              <h4 style={{ 
                color: '#2d3748', 
                margin: '0 0 10px 0',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                Advanced Analytics
              </h4>
              <p style={{ 
                color: '#718096', 
                margin: 0,
                fontSize: '14px'
              }}>
                Gain insights with detailed reporting
              </p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}>
              <div style={{ 
                fontSize: '32px',
                marginBottom: '10px'
              }}>
                🔒
              </div>
              <h4 style={{ 
                color: '#2d3748', 
                margin: '0 0 10px 0',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                Enterprise Security
              </h4>
              <p style={{ 
                color: '#718096', 
                margin: 0,
                fontSize: '14px'
              }}>
                Keep your data safe with advanced security
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleDemo;