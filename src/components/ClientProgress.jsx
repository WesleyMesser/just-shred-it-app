import React from 'react';

const ClientProgress = ({ clientEntries, onBack }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate statistics with safety checks
  const entries = clientEntries || [];
  const totalEntries = entries.length;
  const totalPoints = entries.reduce((sum, entry) => sum + (entry.totalPoints || 0), 0);
  const averagePoints = totalEntries > 0 ? Math.round(totalPoints / totalEntries) : 0;
  const bestDay = totalEntries > 0 ? Math.max(...entries.map(entry => entry.totalPoints || 0)) : 0;
  const bestDayEntry = entries.find(entry => entry.totalPoints === bestDay);

  const stats = [
    { label: 'Total Entries', value: totalEntries, icon: '📝', color: '#667eea' },
    { label: 'Total Points', value: totalPoints, icon: '🏆', color: '#f093fb' },
    { label: 'Average Points', value: averagePoints, icon: '📊', color: '#4facfe' },
    { label: 'Best Day', value: bestDay, icon: '⭐', color: '#43e97b' }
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
              My Progress
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.9)',
              margin: '8px 0 0 0'
            }}>
              Track your fitness journey and achievements
            </p>
          </div>
        </div>

        {/* Summary Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
          gap: isDesktop ? '30px' : '20px',
          marginBottom: '40px'
        }}>
          {stats.map((stat, index) => (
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

        {/* Best Day Highlight */}
        {bestDayEntry && (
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
              🎉 Best Day Achievement
            </h3>
            <p style={{
              fontSize: '1rem',
              margin: '0',
              opacity: 0.9
            }}>
              Your highest scoring day was {bestDayEntry.date} with {bestDayEntry.points} points!
            </p>
          </div>
        )}

        {/* Entries List */}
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
            📅 Daily Entries History
          </h2>

          {entries.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#718096'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📝</div>
              <h3 style={{ fontSize: '1.2rem', margin: '0 0 8px 0' }}>No entries yet</h3>
              <p style={{ margin: '0' }}>Start logging your daily habits to see your progress here!</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr',
              gap: '20px'
            }}>
              {entries.map((entry, index) => (
                <div key={index} style={{
                  background: '#f8fafc',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f1f5f9';
                  e.currentTarget.style.borderColor = '#cbd5e0';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#2d3748'
                      }}>
                        {entry.date}
                      </div>
                      <div style={{
                        fontSize: '0.9rem',
                        color: '#718096'
                      }}>
                        Daily Entry
                      </div>
                    </div>
                    <div style={{
                      background: entry.totalPoints >= 50 ? 'linear-gradient(135deg, #43e97b, #38f9d7)' : 
                                 entry.totalPoints >= 30 ? 'linear-gradient(135deg, #4facfe, #00f2fe)' : 
                                 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                      {entry.totalPoints} pts
                    </div>
                  </div>

                  {/* Habit indicators */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '8px',
                    fontSize: '0.85rem'
                  }}>
                    {[
                      { label: 'Satiety', value: entry.satiety, icon: '🍽️' },
                      { label: 'Water', value: entry.water, icon: '💧' },
                      { label: 'Fruits/Veg', value: entry.fruitsVeggies, icon: '🥗' },
                      { label: 'Nutrition', value: entry.nutritionChoice, icon: '🥑' },
                      { label: 'Rest', value: entry.rejuvenation, icon: '😌' },
                      { label: 'Workout', value: entry.workout, icon: '🏋️' }
                    ].map((habit, idx) => (
                      <div key={idx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: habit.value > 0 ? '#2f855a' : '#718096'
                      }}>
                        <span>{habit.icon}</span>
                        <span style={{ fontWeight: '500' }}>{habit.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bonus indicators */}
                  {(entry.extraWorkout > 0 || entry.weeklyBonus > 0 || entry.specialEvents > 0) && (
                    <div style={{
                      marginTop: '12px',
                      padding: '8px 12px',
                      background: '#e6fffa',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      color: '#2f855a'
                    }}>
                      <div style={{ fontWeight: '600', marginBottom: '4px' }}>Bonuses:</div>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {entry.extraWorkout > 0 && <span>💪 Extra Workout (+{entry.extraWorkout})</span>}
                        {entry.weeklyBonus > 0 && <span>⭐ Weekly Bonus (+{entry.weeklyBonus})</span>}
                        {entry.specialEvents > 0 && <span>🎉 Special Events (+{entry.specialEvents})</span>}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientProgress;