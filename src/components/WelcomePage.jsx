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
      padding: isDesktop ? '40px 60px' : '20px', 
      maxWidth: isDesktop ? '1600px' : '1200px', 
      margin: '0 auto',
      width: isDesktop ? '95%' : '100%'
    }}>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '10px' }}>Welcome to Just Shred It!</h2>
        <p style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', color: '#ffffff', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>Select an option below to get started</p>
      </div>

      {/* Navigation Buttons - Responsive Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: isDesktop ? '60px' : '20px', 
        margin: isDesktop ? '40px 0' : '20px 0',
        padding: '0 10px',
        maxWidth: isDesktop ? '1200px' : 'none',
        marginLeft: 'auto',
        marginRight: 'auto'
      }}>
        {/* Client Side Buttons */}
        <div style={{ 
          textAlign: 'center', 
          padding: isDesktop ? '30px' : '20px', 
          backgroundColor: '#b376f5',
          borderRadius: '12px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '2px solid #6f42c1',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}>
          <h3 style={{ color: '#6f42c1', marginBottom: '20px', fontSize: '1.3rem' }}>Client Portal</h3>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <button onClick={onClientLogin}
                    style={{ 
                      padding: '12px 24px', 
                      backgroundColor: '#6f42c1', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer', 
                      width: '100%',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px' // Touch-friendly
                    }}>
              Client Login
            </button>
            <button onClick={onNewClient}
                    style={{ 
                      padding: '12px 24px', 
                      backgroundColor: '#f7dc6f', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer', 
                      width: '100%',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px' // Touch-friendly
                    }}>
              New Client
            </button>
          </div>
        </div>
        
        {/* Trainer Side Buttons */}
        <div style={{ 
          textAlign: 'center', 
          padding: isDesktop ? '30px' : '20px', 
          backgroundColor: '#b376f5',
          borderRadius: '12px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          border: '2px solid #8e44ad',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}>
          <h3 style={{ color: '#8e44ad', marginBottom: '20px', fontSize: '1.3rem' }}>Trainer Portal</h3>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <button onClick={onTrainerLogin}
                    style={{ 
                      padding: '12px 24px', 
                      backgroundColor: '#8e44ad', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer', 
                      width: '100%',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px' // Touch-friendly
                    }}>
              Trainer Login
            </button>
            <button onClick={onNewTrainer}
                    style={{ 
                      padding: '12px 24px', 
                      backgroundColor: '#ffc107', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer', 
                      width: '100%',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px' // Touch-friendly
                    }}>
              New Trainer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
