import React from 'react';

const Dashboard = ({ userRole, onDailyTracker, onClientProgress, onTeamRankings, onTrainerClients, onTeamProgress }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isClient = userRole === 'client';
  const isTrainer = userRole === 'trainer';

  const clientActions = [
    {
      title: 'Daily Tracker',
      description: 'Log your daily habits and earn points',
      icon: '📝',
      action: onDailyTracker,
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
    },
    {
      title: 'My Progress',
      description: 'View your personal progress and stats',
      icon: '📊',
      action: onClientProgress,
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
    },
    {
      title: 'Team Rankings',
      description: 'See how you rank against your team',
      icon: '🏆',
      action: onTeamRankings,
      gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
    }
  ];

  const trainerActions = [
    {
      title: 'My Clients',
      description: 'View and manage your assigned clients',
      icon: '👥',
      action: onTrainerClients,
      gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)'
    },
    {
      title: 'Team Progress',
      description: 'Analyze overall team performance',
      icon: '📈',
      action: onTeamProgress,
      gradient: 'linear-gradient(135deg, #fa709a, #fee140)'
    }
  ];

  const actions = isClient ? clientActions : trainerActions;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #b376f5 0%, #8e44ad 100%)',
      padding: isDesktop ? '60px 40px' : '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Header */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: isDesktop ? '60px' : '40px',
        maxWidth: '800px'
      }}>
        <h1 style={{ 
          fontSize: isDesktop ? '3rem' : '2.5rem', 
          fontWeight: '700',
          color: 'white',
          margin: '0 0 16px 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          letterSpacing: '-0.02em'
        }}>
          Welcome to Your Dashboard
        </h1>
        <p style={{ 
          fontSize: isDesktop ? '1.3rem' : '1.1rem', 
          color: 'rgba(255,255,255,0.9)', 
          margin: '0 0 8px 0',
          fontWeight: '300',
          letterSpacing: '0.01em'
        }}>
          {isClient ? 'Track your fitness journey and stay motivated' : 'Manage your clients and track their progress'}
        </p>
        <p style={{ 
          fontSize: isDesktop ? '1rem' : '0.9rem', 
          color: 'rgba(255,255,255,0.8)', 
          margin: '0',
          fontWeight: '400'
        }}>
          Choose an action below to get started
        </p>
      </div>

      {/* Action Cards Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: isDesktop ? 'repeat(3, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: isDesktop ? '40px' : '30px', 
        maxWidth: isDesktop ? '1200px' : '400px',
        width: '100%'
      }}>
        {actions.map((action, index) => (
          <div 
            key={action.title}
            style={{ 
              background: 'white',
              borderRadius: '20px',
              padding: isDesktop ? '40px 30px' : '30px 20px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              textAlign: 'center'
            }}
            onClick={action.action}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            }}
          >
            {/* Decorative gradient overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: action.gradient,
              borderRadius: '20px 20px 0 0'
            }} />
            
            {/* Icon */}
            <div style={{
              width: isDesktop ? '80px' : '60px',
              height: isDesktop ? '80px' : '60px',
              background: action.gradient,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px auto',
              fontSize: isDesktop ? '2rem' : '1.5rem',
              boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
            }}>
              {action.icon}
            </div>
            
            <h3 style={{ 
              fontSize: isDesktop ? '1.5rem' : '1.3rem', 
              fontWeight: '600',
              color: '#2d3748',
              margin: '0 0 12px 0',
              textAlign: 'center'
            }}>
              {action.title}
            </h3>
            
            <p style={{ 
              fontSize: '1rem', 
              color: '#718096',
              margin: '0',
              textAlign: 'center',
              lineHeight: '1.5'
            }}>
              {action.description}
            </p>

            {/* Action indicator */}
            <div style={{
              marginTop: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#a0aec0',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}>
              <span style={{ marginRight: '8px' }}>Click to open</span>
              <span style={{ fontSize: '1.2rem' }}>→</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom decoration */}
      <div style={{
        marginTop: isDesktop ? '60px' : '40px',
        textAlign: 'center'
      }}>
        <div style={{
          width: '60px',
          height: '4px',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.3), rgba(255,255,255,0.8), rgba(255,255,255,0.3))',
          borderRadius: '2px',
          margin: '0 auto'
        }} />
      </div>
    </div>
  );
};

export default Dashboard;