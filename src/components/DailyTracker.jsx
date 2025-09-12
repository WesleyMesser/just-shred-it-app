import React from 'react';

const DailyTracker = ({ 
  dailyDate, setDailyDate,
  satiety, setSatiety,
  water, setWater,
  fruitsVeggies, setFruitsVeggies,
  nutritionChoice, setNutritionChoice,
  rejuvenation, setRejuvenation,
  workout, setWorkout,
  extraWorkout, setExtraWorkout,
  weeklyBonus, setWeeklyBonus,
  specialEvents, setSpecialEvents,
  calculateDailyPoints,
  isLoading,
  message,
  error,
  onSubmit,
  onBack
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

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '20px auto', 
      padding: isDesktop ? '40px' : '30px', 
      border: '2px solid #6f42c1', 
      borderRadius: '12px', 
      backgroundColor: '#b376f5', 
      color: 'white',
      maxWidth: isDesktop ? '1000px' : '800px',
      width: '100%',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        width: '100%', 
        marginBottom: '25px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h2 style={{ 
          color: '#6f42c1', 
          margin: 0, 
          fontSize: 'clamp(1.3rem, 4vw, 1.8rem)',
          fontWeight: 'bold'
        }}>
          SHRED Daily Habit Tracker
        </h2>
        <button onClick={onBack}
                style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#6c757d', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  minHeight: '44px',
                  whiteSpace: 'nowrap'
                }}>
          ← Back to Dashboard
        </button>
      </div>

      <p style={{ 
        textAlign: 'center', 
        marginBottom: '30px', 
        fontSize: '1.1rem',
        color: '#666',
        lineHeight: '1.5',
        maxWidth: '600px'
      }}>
        Log your daily points here each day. Be consistent! Points will be updated weekly to our group contest so you can see where you rank.
      </p>
      
      {/* Form Container */}
      <div style={{ 
        width: '100%', 
        maxWidth: isDesktop ? '900px' : '600px',
        display: 'grid',
        gridTemplateColumns: isDesktop ? '1fr 1fr' : '1fr',
        gap: isDesktop ? '40px' : '25px'
      }}>
        {/* Date */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '10px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#333'
          }}>
            📅 Date
          </label>
          <input type="date" value={dailyDate} onChange={(e) => setDailyDate(e.target.value)}
                 style={{ 
                   padding: '12px', 
                   border: '2px solid #6f42c1', 
                   borderRadius: '6px', 
                   width: '100%',
                   fontSize: '1rem',
                   minHeight: '44px'
                 }} />
        </div>
      
        {/* Satiety Scale */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '15px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#333',
            textAlign: 'center'
          }}>
            🍽️ Satiety - Stayed within 3 to 6 on the hunger-satiety scale (30 points)
          </label>
          <select value={satiety} onChange={(e) => setSatiety(Number(e.target.value))} 
                  style={{ 
                    padding: '12px', 
                    border: '2px solid #6f42c1', 
                    borderRadius: '6px', 
                    width: '100%',
                    fontSize: '1rem',
                    minHeight: '44px',
                    backgroundColor: '#b376f5'
                  }}>
          <option value={1}>1. Dizzy/Shaky</option>
          <option value={2}>2. Irritable/Headache</option>
          <option value={3}>3. Growling stomach</option>
          <option value={4}>4. 1st signs of hunger</option>
          <option value={5}>5. Physically full</option>
          <option value={6}>6. Satisfied</option>
          <option value={7}>7. Slightly uncomfortable/tired</option>
          <option value={8}>8. Need to unbutton pants fullness</option>
          <option value={9}>9. Thanksgiving full</option>
          <option value={10}>10. Feeling sick</option>
        </select>
      </div>
      
        {/* Daily Habits */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <h3 style={{ 
            margin: '0 0 20px 0', 
            color: '#333', 
            fontSize: '1.2rem',
            textAlign: 'center'
          }}>
            📋 Daily Habits
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input type="checkbox" checked={water} onChange={(e) => setWater(e.target.checked)} 
                     style={{ transform: 'scale(1.3)', accentColor: '#6f42c1' }} />
              <span><strong>💧 Water</strong> - Drank at least 64 ounces of water (30 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input type="checkbox" checked={fruitsVeggies} onChange={(e) => setFruitsVeggies(e.target.checked)} 
                     style={{ transform: 'scale(1.3)', accentColor: '#6f42c1' }} />
              <span><strong>🥕 Fruits & Vegetables</strong> - Ate at least 6 servings (30 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input type="checkbox" checked={nutritionChoice} onChange={(e) => setNutritionChoice(e.target.checked)} 
                     style={{ transform: 'scale(1.3)', accentColor: '#6f42c1' }} />
              <span><strong>🥗 Nutrition Choice</strong> - Made a good nutritional choice (20 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input type="checkbox" checked={rejuvenation} onChange={(e) => setRejuvenation(e.target.checked)} 
                     style={{ transform: 'scale(1.3)', accentColor: '#6f42c1' }} />
              <span><strong>🧘 Rejuvenation</strong> - Meditation or mindfulness (20 points)</span>
            </label>
          </div>
        </div>
      
        {/* Workout Section */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '15px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#333',
            textAlign: 'center'
          }}>
            💪 Workout Completed
          </label>
          <select value={workout} onChange={(e) => setWorkout(e.target.value)} 
                  style={{ 
                    padding: '12px', 
                    border: '2px solid #6f42c1', 
                    borderRadius: '6px', 
                    width: '100%',
                    fontSize: '1rem',
                    minHeight: '44px',
                    backgroundColor: '#b376f5'
                  }}>
            <option value="none">No workout</option>
            <option value="team">Team workout (40 points)</option>
            <option value="other">Other workout (20 points)</option>
          </select>
          
          {workout === 'team' && (
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              marginTop: '15px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input type="checkbox" checked={extraWorkout} onChange={(e) => setExtraWorkout(e.target.checked)} 
                     style={{ transform: 'scale(1.3)', accentColor: '#6f42c1' }} />
              <span><strong>Extra workout</strong> on team workout day (10 points)</span>
            </label>
          )}
        </div>
      
        {/* Weekly Bonus */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '15px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#333',
            textAlign: 'center'
          }}>
            🏆 Weekly Bonus Challenge
          </label>
          <select
            value={weeklyBonus}
            onChange={(e) => setWeeklyBonus(e.target.value)}
            style={{
              padding: '12px',
              border: '2px solid #6f42c1',
              borderRadius: '6px',
              width: '100%',
              fontSize: '1rem',
              minHeight: '44px',
              backgroundColor: '#fefeff'
            }}
          >
            <option value="">Select weekly bonus...</option>
            <option value="yoga">Week 1: Yoga/Pilates/Tai Chi class (20 points)</option>
            <option value="affirmation">Week 2: Positive affirmation activity (30 points)</option>
            <option value="new_food">Week 3: Try new healthy food/recipe (10 points)</option>
            <option value="group_fitness">Week 4: Group fitness class (15 points)</option>
            <option value="social_media_fast">Week 5: Social media fast (15 points)</option>
          </select>
        </div>

        {/* Special Events */}
        <div style={{ 
          backgroundColor: '#b376f5', 
          padding: '20px', 
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '20px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#333',
            textAlign: 'center'
          }}>
            🎉 Special Events (One-time bonuses)
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input
                type="checkbox"
                checked={specialEvents.kickoff}
                onChange={(e) => setSpecialEvents({...specialEvents, kickoff: e.target.checked})}
                style={{ transform: 'scale(1.3)', accentColor: '#007bff' }}
              />
              <span><strong>Kick off</strong> (20 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input
                type="checkbox"
                checked={specialEvents.sleepLecture}
                onChange={(e) => setSpecialEvents({...specialEvents, sleepLecture: e.target.checked})}
                style={{ transform: 'scale(1.3)', accentColor: '#007bff' }}
              />
              <span><strong>Sleep Lecture</strong> 1/30/25 (25 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input
                type="checkbox"
                checked={specialEvents.nutritionLecture}
                onChange={(e) => setSpecialEvents({...specialEvents, nutritionLecture: e.target.checked})}
                style={{ transform: 'scale(1.3)', accentColor: '#007bff' }}
              />
              <span><strong>Nutrition Lecture</strong> with Jake (50 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input
                type="checkbox"
                checked={specialEvents.acupunctureLecture}
                onChange={(e) => setSpecialEvents({...specialEvents, acupunctureLecture: e.target.checked})}
                style={{ transform: 'scale(1.3)', accentColor: '#007bff' }}
              />
              <span><strong>Acupuncture lecture</strong> February 13th (25 points)</span>
            </label>
            
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '12px',
              backgroundColor: '#b376f5',
              borderRadius: '6px',
              border: '1px solid #dee2e6',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              <input
                type="checkbox"
                checked={specialEvents.meditationWorkshop}
                onChange={(e) => setSpecialEvents({...specialEvents, meditationWorkshop: e.target.checked})}
                style={{ transform: 'scale(1.3)', accentColor: '#007bff' }}
              />
              <span><strong>Intro to Meditation Workshop</strong> (50 points)</span>
            </label>
          </div>
        </div>

        {/* Points Display */}
        <div style={{ 
          marginBottom: '25px', 
          padding: '20px', 
          backgroundColor: '#f3e8ff', 
          borderRadius: '8px',
          border: '2px solid #6f42c1',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            color: '#6f42c1', 
            margin: '0 0 10px 0',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            🎯 Total Points: {calculateDailyPoints()}
          </h3>
          <p style={{ color: '#155724', margin: 0, fontSize: '1rem' }}>
            Great job tracking your habits!
          </p>
        </div>
        
        {/* Submit Button */}
        <button onClick={onSubmit} disabled={isLoading}
                style={{ 
                  padding: '15px 30px', 
                  backgroundColor: isLoading ? '#6c757d' : '#6f42c1', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  cursor: isLoading ? 'not-allowed' : 'pointer', 
                  fontSize: '1.1rem', 
                  fontWeight: 'bold',
                  minHeight: '50px',
                  width: '100%',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s ease'
                }}>
          {isLoading ? '⏳ Submitting...' : '✅ Submit Daily Entry'}
        </button>
      </div>
    </div>
  );
};

export default DailyTracker;
