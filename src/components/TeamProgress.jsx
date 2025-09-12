import React from 'react';

const TeamProgress = ({ teamData, onBack }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate team analytics
  const totalClients = teamData.length;
  const totalPoints = teamData.reduce((sum, client) => sum + client.totalPoints, 0);
  const averagePointsPerDay = totalClients > 0 ? Math.round(totalPoints / totalClients) : 0;
  const teamStreak = Math.min(...teamData.map(client => client.streak || 0));
  const recentActivity = teamData.filter(client => client.lastEntryDate && 
    new Date(client.lastEntryDate) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length;
  
  const topPerformer = totalClients > 0 ? teamData.reduce((max, client) => 
    client.totalPoints > max.totalPoints ? client : max
  ) : null;

  const getPerformanceRating = () => {
    if (averagePointsPerDay >= 40) return { rating: 'Excellent', color: '#43e97b', emoji: '🌟' };
    if (averagePointsPerDay >= 30) return { rating: 'Great', color: '#4facfe', emoji: '🎯' };
    if (averagePointsPerDay >= 20) return { rating: 'Good', color: '#fa709a', emoji: '👍' };
    return { rating: 'Improving', color: '#667eea', emoji: '📈' };
  };

  const performance = getPerformanceRating();

  const teamMetrics = [
    { label: 'Team Size', value: totalClients, icon: '👥', color: '#667eea' },
    { label: 'Total Points', value: totalPoints, icon: '🏆', color: '#f093fb' },
    { label: 'Avg Points/Day', value: averagePointsPerDay, icon: '📊', color: '#4facfe' },
    { label: 'Team Streak', value: teamStreak, icon: '🔥', color: '#43e97b' }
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
              Team Progress
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.9)',
              margin: '8px 0 0 0'
            }}>
              Comprehensive analytics for your team's performance
            </p>
          </div>
        </div>

        {/* Team Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
          gap: isDesktop ? '30px' : '20px',
          marginBottom: '40px'
        }}>
          {teamMetrics.map((metric, index) => (
            <div key={metric.label} style={{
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
                {metric.icon}
              </div>
              <div style={{
                fontSize: isDesktop ? '2rem' : '1.5rem',
                fontWeight: '700',
                color: metric.color,
                marginBottom: '8px'
              }}>
                {metric.value}
              </div>
              <div style={{
                fontSize: '0.9rem',
                color: '#718096',
                fontWeight: '500'
              }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Rating */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          marginBottom: '40px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 20px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            📈 Team Performance Rating
          </h2>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: performance.color,
            color: 'white',
            padding: '16px 32px',
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: '600',
            boxShadow: `0 8px 32px ${performance.color}40`,
            marginBottom: '16px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>{performance.emoji}</span>
            {performance.rating}
          </div>
          
          <p style={{
            fontSize: '1rem',
            color: '#718096',
            margin: '0',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: '1.6'
          }}>
            Based on your team's average daily performance and consistency metrics
          </p>
        </div>

        {/* Top Performer & Activity Summary */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {/* Top Performer */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              color: '#2d3748',
              margin: '0 0 20px 0',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              🏆 Top Performer
            </h3>
            
            {topPerformer ? (
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #fa709a, #fee140)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    boxShadow: '0 4px 16px rgba(250, 112, 154, 0.3)'
                  }}>
                    🥇
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '1.2rem',
                      fontWeight: '600',
                      color: '#2d3748',
                      margin: '0 0 4px 0'
                    }}>
                      {topPerformer.firstName} {topPerformer.lastInitial}
                    </h4>
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#718096',
                      margin: '0'
                    }}>
                      {topPerformer.teamName}
                    </p>
                  </div>
                </div>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '12px'
                }}>
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: '#6f42c1',
                      marginBottom: '4px'
                    }}>
                      {topPerformer.totalPoints}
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
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: '#8e44ad',
                      marginBottom: '4px'
                    }}>
                      {topPerformer.entryCount}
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
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                color: '#718096',
                padding: '20px'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📊</div>
                <p style={{ margin: '0' }}>No data available yet</p>
              </div>
            )}
          </div>

          {/* Activity Summary */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              color: '#2d3748',
              margin: '0 0 20px 0',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              📅 Recent Activity
            </h3>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '20px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #43e97b, #38f9d7)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 4px 16px rgba(67, 233, 123, 0.3)'
              }}>
                📈
              </div>
              <div>
                <h4 style={{
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: '#2d3748',
                  margin: '0 0 4px 0'
                }}>
                  {recentActivity} Active
                </h4>
                <p style={{
                  fontSize: '0.9rem',
                  color: '#718096',
                  margin: '0'
                }}>
                  Clients active in the last 7 days
                </p>
              </div>
            </div>
            
            <div style={{
              background: '#f8fafc',
              borderRadius: '12px',
              padding: '16px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{
                fontSize: '0.9rem',
                color: '#4a5568',
                lineHeight: '1.6',
                marginBottom: '12px'
              }}>
                Activity Insights:
              </div>
              <ul style={{
                margin: '0',
                paddingLeft: '20px',
                fontSize: '0.85rem',
                color: '#718096',
                lineHeight: '1.5'
              }}>
                <li>{recentActivity} out of {totalClients} clients logged entries this week</li>
                <li>Team maintains an average of {averagePointsPerDay} points per day</li>
                <li>Current team streak: {teamStreak} days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamProgress;