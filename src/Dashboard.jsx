import React, { useState, useEffect } from 'react';
import axios from "axios";
import { getRandomUpsell } from "./mockUpsell";

const Dashboard = ({ navigateTo }) => {
  // User state
  const [userName, setUserName] = useState('John Doe');
  const [plan, setPlan] = useState('Pro');
  const [storageUsed, setStorageUsed] = useState('15 GB');
  const [storageTotal, setStorageTotal] = useState('50 GB');
  const [storagePercent, setStoragePercent] = useState(30);
  const [projectsCreated, setProjectsCreated] = useState(5);
  const [projectsTotal, setProjectsTotal] = useState(10);
  const [projectsPercent, setProjectsPercent] = useState(50);
  
  // AI Upsell state
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellMessage, setUpsellMessage] = useState("Click the button to see AI suggestion...");
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  // Toast state
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Simulate fetching user data
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/data/featureUser.json');
      const data = await response.json();
      
      // Calculate percentages
      const storagePercentage = Math.round((data.storage_used / 50) * 100);
      const projectsPercentage = Math.round((data.projects_created / 10) * 100);
      
      setUserName(data.name);
      setPlan(data.plan);
      setStorageUsed(`${data.storage_used} GB`);
      setStoragePercent(storagePercentage);
      setProjectsCreated(data.projects_created);
      setProjectsPercent(projectsPercentage);
      
      setUserData({
        name: data.name,
        plan: data.plan,
        usage: {
          storage: { used: data.storage_used, total: 50 },
          projects: { created: data.projects_created, total: 10 },
          features: data.feature_collaboration_used ? ['collaboration', 'file_upload', 'advanced_search'] : ['file_upload', 'basic_search']
        },
        behavior: data.projects_created > 3 || data.storage_used > 30 ? 'high_activity' : 'low_activity'
      });
    } catch (error) {
      console.error("Error fetching user data:", error);
      // Fallback to mock data
      setUserData({
        name: 'John Doe',
        plan: 'Pro',
        usage: {
          storage: { used: 15, total: 50 },
          projects: { created: 5, total: 10 },
          features: ['file_upload', 'basic_search']
        },
        behavior: 'high_activity'
      });
    }
  };

  const handleGetUpsellMessage = async () => {
    setLoading(true);
    try {
      if (!userData) {
        throw new Error("User data not available");
      }
      
      // Instead of API call, use personalized mock messages based on user data
      let personalizedMessage;
      
      // Check storage usage
      if (userData.usage.storage.used > (userData.usage.storage.total * 0.7)) {
        personalizedMessage = `${userData.name}, you're using ${Math.round((userData.usage.storage.used/userData.usage.storage.total)*100)}% of your storage! Upgrade to our Enterprise plan to get unlimited storage and never worry about running out of space again.`;
      } 
      // Check project usage
      else if (userData.usage.projects.created > (userData.usage.projects.total * 0.7)) {
        personalizedMessage = `${userData.name}, you're approaching your project limit! Upgrade to our Enterprise plan for unlimited projects and advanced collaboration tools.`;
      }
      // Check plan type
      else if (userData.plan === 'Free') {
        personalizedMessage = `${userData.name}, unlock premium features by upgrading to our Pro plan! Get 5x more storage, unlimited projects, and priority support for just $19.99/month.`;
      }
      // For Pro users
      else if (userData.plan === 'Pro') {
        personalizedMessage = `${userData.name}, take your workflow to the next level! Upgrade to Enterprise for unlimited storage, advanced analytics, and dedicated support. Perfect for growing teams.`;
      }
      // High activity users
      else if (userData.behavior === 'high_activity') {
        personalizedMessage = `${userData.name}, power users like you love our Enterprise plan! Unlock advanced collaboration features, unlimited storage, and priority support to boost your productivity.`;
      }
      // Default personalized message
      else {
        personalizedMessage = `${userData.name}, upgrade your plan today to unlock more features tailored to your workflow needs! Our Enterprise plan offers the best value for users like you.`;
      }
      
      setUpsellMessage(personalizedMessage);
      setToastMessage(personalizedMessage);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 5000);
    } catch (error) {
      console.error("Error getting upsell message:", error);
      
      // Create personalized fallback messages based on user data
      let fallbackMessage;
      if (userData) {
        if (userData.usage.storage.used > (userData.usage.storage.total * 0.7)) {
          fallbackMessage = `${userData.name}, you're using ${Math.round((userData.usage.storage.used/userData.usage.storage.total)*100)}% of your storage! Upgrade now to get 3x more space and never worry about running out again.`;
        } else if (userData.usage.projects.created > (userData.usage.projects.total * 0.7)) {
          fallbackMessage = `${userData.name}, you're approaching your project limit! Upgrade to our Enterprise plan for unlimited projects and advanced collaboration tools.`;
        } else {
          fallbackMessage = getRandomUpsell();
        }
      } else {
        fallbackMessage = getRandomUpsell();
      }
      
      setUpsellMessage(fallbackMessage);
      setToastMessage(fallbackMessage);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 5000);
    }
    setLoading(false);
  };

  const toggleUpsell = () => {
    setShowUpsell(!showUpsell);
    if (!showUpsell) handleGetUpsellMessage();
  };

  const handleUploadFile = () => {
    alert('File upload simulated! Storage usage increased.');
  };

  const handleCreateProject = () => {
    alert('Project creation simulated! Project count increased.');
  };

  // Navigation handlers
  const handleUpgradeClick = () => {
    navigateTo('upgrade');
  };

  const handleScheduleDemoClick = () => {
    navigateTo('demo');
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
          paddingBottom: '20px'
        }}>
          <h1 style={{ 
            color: '#2d3748', 
            fontSize: '32px', 
            margin: '0 0 10px 0', 
            fontWeight: 'bold',
            background: 'linear-gradient(90deg, #4a6cf7, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>🚀 Smart Upsell Agent</h1>
          <p style={{ color: '#4a5568', fontSize: '18px', margin: 0 }}>
            Welcome back, <strong style={{ color: '#4a6cf7' }}>{userData?.name || userName}</strong>! | 
            Current plan: <span style={{ 
              backgroundColor: userData?.plan === 'Free' ? '#ebf8ff' : '#ebf5ff', 
              color: userData?.plan === 'Free' ? '#3182ce' : '#805ad5',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>{userData?.plan || plan}</span>
          </p>
        </header>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '30px', 
          marginBottom: '40px' 
        }}>
          
          {/* Storage Section */}
          <div style={{ 
            padding: '25px', 
            border: '1px solid #edf2f7', 
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
            transition: 'transform 0.2s ease',
            cursor: 'pointer',
            background: 'linear-gradient(to bottom, #ffffff, #f9fafc)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ color: '#2d3748', fontSize: '20px', margin: 0, fontWeight: '600' }}>📦 Storage Usage</h2>
              <span style={{ 
                backgroundColor: storagePercent > 80 ? '#fff5f5' : '#f0fff4', 
                color: storagePercent > 80 ? '#e53e3e' : '#38a169',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {storagePercent > 80 ? 'Almost Full' : 'Good Standing'}
              </span>
            </div>
            <p style={{ color: '#4a5568', margin: '0 0 15px 0', fontSize: '16px' }}>
              <strong>{storageUsed}</strong> of <strong>{storageTotal}</strong> used
            </p>
            <div style={{ 
              backgroundColor: '#edf2f7', 
              borderRadius: '10px', 
              height: '10px', 
              overflow: 'hidden',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <div
                style={{
                  background: storagePercent > 80 
                    ? 'linear-gradient(90deg, #fc8181, #f56565)' 
                    : 'linear-gradient(90deg, #4299e1, #3182ce)',
                  height: '100%',
                  width: `${storagePercent}%`,
                  transition: 'width 0.5s ease',
                  borderRadius: '10px'
                }}
              />
            </div>
            <p style={{ 
              color: '#718096', 
              fontSize: '14px', 
              margin: '10px 0 0 0',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <span>{storagePercent}% used</span>
              <span>{userData?.plan === 'Free' ? 'Upgrade for more' : 'Expand anytime'}</span>
            </p>
          </div>

          {/* Projects Section */}
          <div style={{ 
            padding: '25px', 
            border: '1px solid #edf2f7', 
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
            transition: 'transform 0.2s ease',
            cursor: 'pointer',
            background: 'linear-gradient(to bottom, #ffffff, #f9fafc)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ color: '#2d3748', fontSize: '20px', margin: 0, fontWeight: '600' }}>📊 Projects Created</h2>
              <span style={{ 
                backgroundColor: projectsPercent > 80 ? '#fff5f5' : '#f0fff4', 
                color: projectsPercent > 80 ? '#e53e3e' : '#38a169',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {projectsPercent > 80 ? 'Almost Full' : 'Good Standing'}
              </span>
            </div>
            <p style={{ color: '#4a5568', margin: '0 0 15px 0', fontSize: '16px' }}>
              <strong>{projectsCreated}</strong> of <strong>{projectsTotal}</strong> projects
            </p>
            <div style={{ 
              backgroundColor: '#edf2f7', 
              borderRadius: '10px', 
              height: '10px', 
              overflow: 'hidden',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <div
                style={{
                  background: projectsPercent > 80 
                    ? 'linear-gradient(90deg, #fc8181, #f56565)' 
                    : 'linear-gradient(90deg, #48bb78, #38a169)',
                  height: '100%',
                  width: `${projectsPercent}%`,
                  transition: 'width 0.5s ease',
                  borderRadius: '10px'
                }}
              />
            </div>
            <p style={{ 
              color: '#718096', 
              fontSize: '14px', 
              margin: '10px 0 0 0',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <span>{projectsPercent}% utilized</span>
              <span>{userData?.plan === 'Free' ? 'Upgrade for more' : 'Expand anytime'}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center', 
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={handleUploadFile}
            style={{
              backgroundColor: '#4a6cf7',
              color: 'white',
              border: 'none',
              padding: '14px 28px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(74, 108, 247, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#3a5ce4';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(74, 108, 247, 0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#4a6cf7';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(74, 108, 247, 0.2)';
            }}
          >
            📁 Upload File
          </button>
          <button
            onClick={handleCreateProject}
            style={{
              backgroundColor: '#38a169',
              color: 'white',
              border: 'none',
              padding: '14px 28px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(56, 161, 105, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#2f855a';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(56, 161, 105, 0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#38a169';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(56, 161, 105, 0.2)';
            }}
          >
            🛠️ Create Project
          </button>
        </div>

        {/* AI Upsell Section */}
        <div style={{ 
          textAlign: 'center', 
          padding: '30px', 
          border: '2px dashed #cbd5e0', 
          borderRadius: '16px', 
          backgroundColor: '#f7fafc',
          transition: 'all 0.3s ease',
          marginBottom: '30px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {loading && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '4px solid #e2e8f0',
                borderTopColor: '#4a6cf7',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
            </div>
          )}
          
          <h2 style={{ 
            color: '#2d3748', 
            fontSize: '22px', 
            marginTop: 0,
            marginBottom: '20px',
            fontWeight: '600'
          }}>
            ✨ AI-Powered Suggestions
          </h2>
          
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            marginBottom: '25px',
            minHeight: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #edf2f7'
          }}>
            <p style={{ 
              color: '#4a5568', 
              fontSize: '18px', 
              margin: 0,
              lineHeight: 1.6,
              fontStyle: showUpsell ? 'normal' : 'italic'
            }}>
              {showUpsell ? upsellMessage : "Click the button below to see AI suggestion..."}
            </p>
          </div>
          
          <button
            onClick={toggleUpsell}
            style={{
              backgroundColor: '#7c3aed',
              color: 'white',
              border: 'none',
              padding: '14px 32px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.2)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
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
            disabled={loading}
          >
            {showUpsell ? '🔄 Refresh Suggestion' : '✨ Get AI Suggestion'}
          </button>
        </div>

        {/* Upgrade Buttons */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={handleUpgradeClick}
            style={{
              backgroundColor: '#f6e05e',
              color: '#744210',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(246, 224, 94, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#ecc94b';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(246, 224, 94, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#f6e05e';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(246, 224, 94, 0.3)';
            }}
          >
            ⭐ Upgrade Now
          </button>
          <button
            onClick={handleScheduleDemoClick}
            style={{
              backgroundColor: 'white',
              color: '#4a6cf7',
              border: '2px solid #4a6cf7',
              padding: '14px 30px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(74, 108, 247, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#f7fafc';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(74, 108, 247, 0.15)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(74, 108, 247, 0.1)';
            }}
          >
            📅 Schedule Demo
          </button>
          <button
            onClick={() => alert('Feature list will be shown!')}
            style={{
              backgroundColor: 'transparent',
              color: '#718096',
              border: '2px solid #cbd5e0',
              padding: '14px 30px',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#f7fafc';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            📋 See Features
          </button>
        </div>

        {/* Usage Tip */}
        <div style={{ 
          backgroundColor: '#ebf8ff', 
          padding: '20px', 
          borderRadius: '12px',
          border: '1px solid #bee3f8',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '15px'
        }}>
          <div style={{ 
            backgroundColor: '#4299e1', 
            color: 'white', 
            borderRadius: '50%', 
            width: '30px', 
            height: '30px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            flexShrink: 0,
            fontWeight: 'bold',
            fontSize: '18px'
          }}>
            💡
          </div>
          <div>
            <h3 style={{ color: '#2b6cb0', margin: '0 0 8px 0', fontSize: '18px' }}>Pro Tip</h3>
            <p style={{ color: '#4a5568', margin: 0, fontSize: '15px', lineHeight: 1.6 }}>
              Our AI assistant analyzes your usage patterns to provide personalized recommendations. 
              Click the "Get AI Suggestion" button to see how you can optimize your workflow!
            </p>
          </div>
        </div>
      </div>
      
      {/* Toast Notification */}
      {toastVisible && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: 'white',
          padding: '20px 25px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          maxWidth: '350px',
          zIndex: 1000,
          borderLeft: '5px solid #4a6cf7',
          animation: 'slideIn 0.3s ease-out forwards'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
            <div style={{ 
              backgroundColor: '#ebf5ff', 
              color: '#4a6cf7', 
              borderRadius: '50%', 
              width: '36px', 
              height: '36px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0,
              fontSize: '20px'
            }}>
              ✨
            </div>
            <div>
              <h4 style={{ margin: '0 0 5px 0', color: '#2d3748', fontSize: '16px' }}>AI Suggestion</h4>
              <p style={{ margin: 0, color: '#4a5568', fontSize: '14px', lineHeight: 1.5 }}>{toastMessage}</p>
            </div>
          </div>
          <button 
            onClick={() => setToastVisible(false)}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              color: '#a0aec0'
            }}
          >
            ✕
          </button>
        </div>
      )}
      
      {/* Add CSS for animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `
      }} />
    </div>
  );
};

export default Dashboard;