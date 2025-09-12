import React from 'react';

const WelcomePage = ({ onClientLogin, onTrainerLogin, onNewClient, onNewTrainer }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #b376f5 0%, #8e44ad 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: isDesktop ? '60px 40px' : '40px 20px'
    }}>
      {/* Header Section */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: isDesktop ? '60px' : '40px',
        maxWidth: '800px'
      }}>
        <h1 style={{ 
          fontSize: isDesktop ? '3.5rem' : '2.5rem', 
          fontWeight: '700',
          color: 'white',
          margin: '0 0 16px 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          letterSpacing: '-0.02em'
        }}>
          Just Shred It
        </h1>
        <p style={{ 
          fontSize: isDesktop ? '1.4rem' : '1.1rem', 
          color: 'rgba(255,255,255,0.9)', 
          margin: '0 0 8px 0',
          fontWeight: '300',
          letterSpacing: '0.01em'
        }}>
          Fitness Tracking Platform
        </p>
        <p style={{ 
          fontSize: isDesktop ? '1.1rem' : '1rem', 
          color: 'rgba(255,255,255,0.8)', 
          margin: '0',
          fontWeight: '400'
        }}>
          Choose your portal to get started
        </p>
      </div>

      {/* Portal Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr', 
        gap: isDesktop ? '40px' : '30px', 
        maxWidth: isDesktop ? '1000px' : '400px',
        width: '100%'
      }}>
        {/* Client Portal Card */}
        <div style={{ 
          background: 'white',
          borderRadius: '20px',
          padding: isDesktop ? '40px' : '30px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.2)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        }}>
          {/* Decorative gradient overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #6f42c1, #b376f5)',
            borderRadius: '20px 20px 0 0'
          }} />
          
          {/* Icon */}
          <div style={{
            width: isDesktop ? '80px' : '60px',
            height: isDesktop ? '80px' : '60px',
            background: 'linear-gradient(135deg, #6f42c1, #b376f5)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px auto',
            fontSize: isDesktop ? '2rem' : '1.5rem'
          }}>
            💪
          </div>
          
          <h2 style={{ 
            fontSize: isDesktop ? '1.8rem' : '1.5rem', 
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 12px 0',
            textAlign: 'center'
          }}>
            Client Portal
          </h2>
          
          <p style={{ 
            fontSize: '1rem', 
            color: '#718096',
            margin: '0 0 32px 0',
            textAlign: 'center',
            lineHeight: '1.5'
          }}>
            Track your daily habits, view progress, and compete with your team
          </p>
          
          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={onClientLogin}
              style={{ 
                background: 'linear-gradient(135deg, #6f42c1, #b376f5)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '16px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(111, 66, 193, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(111, 66, 193, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(111, 66, 193, 0.3)';
              }}
            >
              Sign In
            </button>
            
            <button 
              onClick={onNewClient}
              style={{ 
                background: 'transparent',
                color: '#6f42c1',
                border: '2px solid #6f42c1',
                borderRadius: '12px',
                padding: '14px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#6f42c1';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#6f42c1';
              }}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Trainer Portal Card */}
        <div style={{ 
          background: 'white',
          borderRadius: '20px',
          padding: isDesktop ? '40px' : '30px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.2)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        }}>
          {/* Decorative gradient overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #8e44ad, #b376f5)',
            borderRadius: '20px 20px 0 0'
          }} />
          
          {/* Icon */}
          <div style={{
            width: isDesktop ? '80px' : '60px',
            height: isDesktop ? '80px' : '60px',
            background: 'linear-gradient(135deg, #8e44ad, #b376f5)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px auto',
            fontSize: isDesktop ? '2rem' : '1.5rem'
          }}>
            🏋️
          </div>
          
          <h2 style={{ 
            fontSize: isDesktop ? '1.8rem' : '1.5rem', 
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 12px 0',
            textAlign: 'center'
          }}>
            Trainer Portal
          </h2>
          
          <p style={{ 
            fontSize: '1rem', 
            color: '#718096',
            margin: '0 0 32px 0',
            textAlign: 'center',
            lineHeight: '1.5'
          }}>
            Manage your clients, track team progress, and analyze performance
          </p>
          
          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={onTrainerLogin}
              style={{ 
                background: 'linear-gradient(135deg, #8e44ad, #b376f5)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '16px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(142, 68, 173, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(142, 68, 173, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(142, 68, 173, 0.3)';
              }}
            >
              Sign In
            </button>
            
            <button 
              onClick={onNewTrainer}
              style={{ 
                background: 'transparent',
                color: '#8e44ad',
                border: '2px solid #8e44ad',
                borderRadius: '12px',
                padding: '14px 24px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#8e44ad';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#8e44ad';
              }}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;