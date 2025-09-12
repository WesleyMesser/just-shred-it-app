import React from 'react';

const TeamRankings = ({ teamData, onBack }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate team statistics
  const totalMembers = teamData.length;
  const totalPoints = teamData.reduce((sum, member) => sum + member.totalPoints, 0);
  const averagePoints = totalMembers > 0 ? Math.round(totalPoints / totalMembers) : 0;
  const mostActiveMember = totalMembers > 0 ? teamData.reduce((max, member) => 
    member.entryCount > max.entryCount ? member : max
  ) : null;

  const teamStats = [
    { label: 'Team Members', value: totalMembers, icon: '👥', color: '#667eea' },
    { label: 'Total Points', value: totalPoints, icon: '🏆', color: '#f093fb' },
    { label: 'Average Points', value: averagePoints, icon: '📊', color: '#4facfe' },
    { label: 'Most Active', value: mostActiveMember ? mostActiveMember.entryCount : 0, icon: '⭐', color: '#43e97b' }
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
              Team Rankings
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.9)',
              margin: '8px 0 0 0'
            }}>
              See how you stack up against your teammates
            </p>
          </div>
        </div>

        {/* Team Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
          gap: isDesktop ? '30px' : '20px',
          marginBottom: '40px'
        }}>
          {teamStats.map((stat, index) => (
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

        {/* Most Active Highlight */}
        {mostActiveMember && (
          <div style={{
            background: 'linear-gradient(135deg, #fa709a, #fee140)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '40px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(250, 112, 154, 0.3)'
          }}>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              margin: '0 0 8px 0'
            }}>
              🔥 Most Active Member
            </h3>
            <p style={{
              fontSize: '1rem',
              margin: '0',
              opacity: 0.9
            }}>
              {mostActiveMember.firstName} {mostActiveMember.lastInitial} leads with {mostActiveMember.entryCount} entries!
            </p>
          </div>
        )}

        {/* Rankings Table */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: isDesktop ? '40px' : '30px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          marginBottom: '30px'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 30px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            🏆 Leaderboard
          </h2>

          {teamData.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#718096'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>👥</div>
              <h3 style={{ fontSize: '1.2rem', margin: '0 0 8px 0' }}>No team data yet</h3>
              <p style={{ margin: '0' }}>Team rankings will appear here as members log their progress!</p>
            </div>
          ) : (
            <div style={{
              overflowX: 'auto'
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <thead>
                  <tr style={{
                    background: '#f8fafc',
                    borderRadius: '8px'
                  }}>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Rank
                    </th>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Name
                    </th>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Team
                    </th>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'right',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Total Points
                    </th>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'right',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Average
                    </th>
                    <th style={{
                      padding: '16px 12px',
                      textAlign: 'right',
                      fontWeight: '600',
                      color: '#4a5568',
                      fontSize: '0.9rem',
                      borderBottom: '2px solid #e2e8f0'
                    }}>
                      Entries
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {teamData.map((member, index) => {
                    const rank = index + 1;
                    const isTopThree = rank <= 3;
                    
                    return (
                      <tr key={member.id} style={{
                        borderBottom: '1px solid #e2e8f0',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#f8fafc';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}>
                        <td style={{
                          padding: '16px 12px',
                          fontWeight: '600',
                          color: isTopThree ? '#2d3748' : '#718096'
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}>
                            {rank === 1 && <span style={{ fontSize: '1.2rem' }}>🥇</span>}
                            {rank === 2 && <span style={{ fontSize: '1.2rem' }}>🥈</span>}
                            {rank === 3 && <span style={{ fontSize: '1.2rem' }}>🥉</span>}
                            {rank > 3 && <span style={{ fontSize: '1rem' }}>#{rank}</span>}
                          </div>
                        </td>
                        <td style={{
                          padding: '16px 12px',
                          fontWeight: '600',
                          color: '#2d3748'
                        }}>
                          {member.firstName} {member.lastInitial}
                        </td>
                        <td style={{
                          padding: '16px 12px',
                          color: '#718096',
                          fontSize: '0.9rem'
                        }}>
                          {member.teamName}
                        </td>
                        <td style={{
                          padding: '16px 12px',
                          textAlign: 'right',
                          fontWeight: '600',
                          color: '#2d3748'
                        }}>
                          {member.totalPoints}
                        </td>
                        <td style={{
                          padding: '16px 12px',
                          textAlign: 'right',
                          color: '#718096'
                        }}>
                          {member.averagePoints}
                        </td>
                        <td style={{
                          padding: '16px 12px',
                          textAlign: 'right',
                          color: '#718096'
                        }}>
                          {member.entryCount}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamRankings;