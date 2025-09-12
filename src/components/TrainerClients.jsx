import React from 'react';

const TrainerClients = ({ trainerClients, onBack }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate trainer statistics
  const totalClients = trainerClients.length;
  const totalPoints = trainerClients.reduce((sum, client) => sum + client.totalPoints, 0);
  const averagePoints = totalClients > 0 ? Math.round(totalPoints / totalClients) : 0;
  const mostActiveClient = totalClients > 0 ? trainerClients.reduce((max, client) => 
    client.entryCount > max.entryCount ? client : max
  ) : null;

  const trainerStats = [
    { label: 'Total Clients', value: totalClients, icon: '👥', color: '#667eea' },
    { label: 'Total Points', value: totalPoints, icon: '🏆', color: '#f093fb' },
    { label: 'Average Points', value: averagePoints, icon: '📊', color: '#4facfe' },
    { label: 'Most Active', value: mostActiveClient ? mostActiveClient.entryCount : 0, icon: '⭐', color: '#43e97b' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #b376f5 0%, #8e44ad 100%)',
      padding: isDesktop ? '60px 40px' : '40px 20px'
    }}>
      <div style={{
        maxWidth: isDesktop ? '1200px' : '100%',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '40px'
        }}>
          <button
            onClick={onBack}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 20px',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backdropFilter: 'blur(10px)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
              e.currentTarget.style.transform = 'translateX(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            ← Back to Dashboard
          </button>
          
          <div style={{ textAlign: 'center', flex: 1 }}>
            <h1 style={{
              fontSize: isDesktop ? '2.5rem' : '2rem',
              fontWeight: '700',
              color: 'white',
              margin: '0',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}>
              My Clients
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.9)',
              margin: '8px 0 0 0'
            }}>
              Manage and track your assigned clients' progress
            </p>
          </div>
        </div>

        {/* Trainer Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
          gap: isDesktop ? '30px' : '20px',
          marginBottom: '40px'
        }}>
          {trainerStats.map((stat, index) => (
            <div key={stat.label} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)';
            }}>
              <div style={{
                fontSize: '2rem',
                marginBottom: '12px'
              }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: isDesktop ? '2rem' : '1.5rem',
                fontWeight: '700',
                color: stat.color,
                marginBottom: '8px'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '0.9rem',
                color: '#718096',
                fontWeight: '500'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Most Active Client Highlight */}
        {mostActiveClient && (
          <div style={{
            background: 'linear-gradient(135deg, #43e97b, #38f9d7)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '40px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(67, 233, 123, 0.3)'
          }}>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              margin: '0 0 8px 0'
            }}>
              🔥 Most Active Client
            </h3>
            <p style={{
              fontSize: '1rem',
              margin: '0',
              opacity: 0.9
            }}>
              {mostActiveClient.firstName} {mostActiveClient.lastInitial} leads with {mostActiveClient.entryCount} entries!
            </p>
          </div>
        )}

        {/* Clients Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr',
          gap: '30px',
          marginBottom: '30px'
        }}>
          {trainerClients.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1',
              background: 'white',
              borderRadius: '20px',
              padding: '60px 40px',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>👥</div>
              <h3 style={{ fontSize: '1.5rem', margin: '0 0 12px 0', color: '#2d3748' }}>No clients assigned yet</h3>
              <p style={{ color: '#718096', margin: '0' }}>Your assigned clients will appear here once they register and are linked to your account.</p>
            </div>
          ) : (
            trainerClients.map((client, index) => (
              <div key={client.id} style={{
                background: 'white',
                borderRadius: '20px',
                padding: '30px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                border: '1px solid rgba(255,255,255,0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}>
                {/* Client Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px'
                }}>
                  <div>
                    <h3 style={{
                      fontSize: '1.3rem',
                      fontWeight: '600',
                      color: '#2d3748',
                      margin: '0 0 4px 0'
                    }}>
                      {client.firstName} {client.lastInitial}
                    </h3>
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#718096',
                      margin: '0'
                    }}>
                      {client.teamName}
                    </p>
                  </div>
                  <div style={{
                    background: 'linear-gradient(135deg, #8e44ad, #b376f5)',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    boxShadow: '0 2px 8px rgba(142, 68, 173, 0.3)'
                  }}>
                    #{index + 1}
                  </div>
                </div>

                {/* Client Stats Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: '#6f42c1',
                      marginBottom: '4px'
                    }}>
                      {client.totalPoints}
                    </div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: '#718096',
                      fontWeight: '500'
                    }}>
                      Total Points
                    </div>
                  </div>
                  
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: '#8e44ad',
                      marginBottom: '4px'
                    }}>
                      {client.averagePoints}
                    </div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: '#718096',
                      fontWeight: '500'
                    }}>
                      Average
                    </div>
                  </div>
                  
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: '#43e97b',
                      marginBottom: '4px'
                    }}>
                      {client.bestDay}
                    </div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: '#718096',
                      fontWeight: '500'
                    }}>
                      Best Day
                    </div>
                  </div>
                  
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: '#4facfe',
                      marginBottom: '4px'
                    }}>
                      {client.entryCount}
                    </div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: '#718096',
                      fontWeight: '500'
                    }}>
                      Entries
                    </div>
                  </div>
                </div>

                {/* Client Contact */}
                <div style={{
                  background: '#e6fffa',
                  borderRadius: '12px',
                  padding: '16px',
                  border: '1px solid #9ae6b4'
                }}>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#2f855a',
                    fontWeight: '500',
                    marginBottom: '4px'
                  }}>
                    📧 Contact Information
                  </div>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#2f855a'
                  }}>
                    {client.email}
                  </div>
                  {client.lastEntryDate && (
                    <div style={{
                      fontSize: '0.8rem',
                      color: '#2f855a',
                      marginTop: '4px',
                      opacity: 0.8
                    }}>
                      Last entry: {client.lastEntryDate}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainerClients;