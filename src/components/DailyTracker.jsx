import React from 'react';

const DailyTracker = ({ 
  onSubmitDailyEntry, 
  onBack, 
  isLoading,
  dailyPoints,
  message,
  error,
  satiety, setSatiety,
  water, setWater,
  fruitsVeggies, setFruitsVeggies,
  nutritionChoice, setNutritionChoice,
  rejuvenation, setRejuvenation,
  workout, setWorkout,
  extraWorkout, setExtraWorkout,
  weeklyBonus, setWeeklyBonus,
  specialEvents, setSpecialEvents
}) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitDailyEntry();
  };

  const habitItems = [
    { label: 'Satiety (1-10)', value: satiety, setter: setSatiety, emoji: '🍽️', description: 'Rate your fullness after meals', type: 'number', min: 1, max: 10 },
    { label: 'Water Intake (cups)', value: water, setter: setWater, emoji: '💧', description: 'How many cups of water today?', type: 'number', min: 0, max: 20 },
    { label: 'Fruits & Vegetables', value: fruitsVeggies, setter: setFruitsVeggies, emoji: '🥗', description: 'Servings of fruits and vegetables', type: 'number', min: 0, max: 10 },
    { label: 'Nutrition Choice', value: nutritionChoice, setter: setNutritionChoice, emoji: '🥑', description: 'Healthy food choices made', type: 'number', min: 0, max: 5 },
    { label: 'Rejuvenation (1-10)', value: rejuvenation, setter: setRejuvenation, emoji: '😌', description: 'Rate your rest and recovery', type: 'number', min: 1, max: 10 },
    { label: 'Workout', value: workout, setter: setWorkout, emoji: '🏋️', description: 'Main workout completed', type: 'select', options: [
      { value: 'none', label: 'No Workout' },
      { value: 'team', label: 'Team Workout' },
      { value: 'other', label: 'Other Workout' }
    ]},
    { label: 'Extra Workout', value: extraWorkout, setter: setExtraWorkout, emoji: '💪', description: 'Additional exercise session', type: 'number', min: 0, max: 5 },
    { label: 'Weekly Bonus', value: weeklyBonus, setter: setWeeklyBonus, emoji: '⭐', description: 'Weekly challenge completed', type: 'number', min: 0, max: 5 }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #b376f5 0%, #8e44ad 100%)',
      padding: isDesktop ? '60px 40px' : '40px 20px'
    }}>
      <div style={{
        maxWidth: isDesktop ? '1000px' : '800px',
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
              Daily Habit Tracker
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.9)',
              margin: '8px 0 0 0'
            }}>
              Log your daily habits and earn points
            </p>
          </div>
        </div>

        {/* Points Display */}
        {dailyPoints > 0 && (
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '30px',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#6f42c1',
              marginBottom: '8px'
            }}>
              🎯 {dailyPoints} Points
            </div>
            <p style={{
              fontSize: '1rem',
              color: '#718096',
              margin: '0'
            }}>
              Great job on your daily habits!
            </p>
          </div>
        )}

        {/* Messages */}
        {(message || error) && (
          <div style={{
            background: error ? 'rgba(254, 215, 215, 0.95)' : 'rgba(198, 246, 213, 0.95)',
            color: error ? '#c53030' : '#2f855a',
            padding: '16px 24px',
            borderRadius: '12px',
            marginBottom: '30px',
            border: `1px solid ${error ? '#feb2b2' : '#9ae6b4'}`,
            backdropFilter: 'blur(10px)'
          }}>
            {error || message}
          </div>
        )}

        {/* Main Form Card */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: isDesktop ? '40px' : '30px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          marginBottom: '30px'
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : '1fr',
              gap: isDesktop ? '30px' : '20px'
            }}>
              {habitItems.map((item, index) => (
                <div key={item.label} style={{
                  background: '#f8fafc',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}>
                    <span style={{
                      fontSize: '1.5rem',
                      marginRight: '12px'
                    }}>
                      {item.emoji}
                    </span>
                    <div>
                      <label style={{
                        display: 'block',
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#2d3748',
                        marginBottom: '4px'
                      }}>
                        {item.label}
                      </label>
                      <p style={{
                        fontSize: '0.85rem',
                        color: '#718096',
                        margin: '0',
                        lineHeight: '1.4'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {item.type === 'select' ? (
                    <select
                      value={item.value}
                      onChange={(e) => item.setter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        transition: 'border-color 0.2s ease',
                        boxSizing: 'border-box',
                        backgroundColor: 'white'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#6f42c1'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    >
                      {item.options.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="number"
                      value={item.value}
                      onChange={(e) => item.setter(Number(e.target.value))}
                      min={item.min || 0}
                      max={item.max || 10}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        transition: 'border-color 0.2s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#6f42c1'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div style={{
              marginTop: '40px',
              textAlign: 'center'
            }}>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  background: 'linear-gradient(135deg, #6f42c1, #b376f5)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px 48px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  opacity: isLoading ? 0.7 : 1,
                  boxShadow: '0 4px 12px rgba(111, 66, 193, 0.3)',
                  minWidth: '200px'
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(111, 66, 193, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(111, 66, 193, 0.3)';
                  }
                }}
              >
{isLoading ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <div style={{
                      width: '16px',
                      height: '16px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Submitting...
                  </div>
                ) : 'Submit Daily Entry'}
              </button>
            </div>
          </form>
        </div>

        {/* Tips Card */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '16px',
          padding: '24px',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 16px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            💡 Tips for Success
          </h3>
          <ul style={{
            margin: '0',
            paddingLeft: '20px',
            color: '#4a5568',
            lineHeight: '1.6'
          }}>
            <li>Be honest with your ratings - this helps track real progress</li>
            <li>Try to log your habits at the same time each day</li>
            <li>Small consistent actions lead to big results</li>
            <li>Celebrate your wins, no matter how small!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DailyTracker;