import React from 'react';

const ClientProgress = ({ entries, onBack }) => {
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
      margin: '20px 0', 
      padding: isDesktop ? '30px' : '20px', 
      border: '2px solid #17a2b8', 
      borderRadius: '12px', 
      backgroundColor: '#b376f5', 
      color: 'white',
      maxWidth: isDesktop ? '1200px' : '100%',
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <h2 style={{ color: '#17a2b8', margin: 0 }}>Your Progress</h2>
        <button onClick={onBack}
                style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          ← Back to Dashboard
        </button>
      </div>
      
      {entries.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#6c757d' }}>No entries found</h3>
          <p>Start tracking your daily habits to see your progress here!</p>
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '1000px' }}>
          {/* Summary Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isDesktop ? 'repeat(4, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: isDesktop ? '30px' : '20px', 
            marginBottom: isDesktop ? '40px' : '30px',
            width: '100%'
          }}>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Total Entries</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>{entries.length}</p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Average Points</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>
                {Math.round(entries.reduce((sum, entry) => sum + entry.totalPoints, 0) / entries.length) || 0}
              </p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Best Day</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>
                {Math.max(...entries.map(entry => entry.totalPoints)) || 0}
              </p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Total Points</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>
                {entries.reduce((sum, entry) => sum + entry.totalPoints, 0)}
              </p>
            </div>
          </div>

          {/* Entries Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: isDesktop ? '30px' : '20px',
            width: '100%'
          }}>
            {entries.map((entry) => (
              <div key={entry.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 style={{ color: '#17a2b8', margin: 0 }}>{entry.date}</h3>
                  <div style={{ backgroundColor: '#17a2b8', color: 'white', padding: '5px 10px', borderRadius: '15px', fontSize: '14px', fontWeight: 'bold' }}>
                    {entry.totalPoints} pts
                  </div>
                </div>
                
                <div style={{ fontSize: '14px', color: '#666' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.satiety >= 3 && entry.satiety <= 6 ? '#4a7c59' : '#dc3545' }}>
                        {entry.satiety >= 3 && entry.satiety <= 6 ? '✓' : '✗'}
                      </span>
                      <span>Satiety ({entry.satiety}/10)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.water ? '#4a7c59' : '#dc3545' }}>
                        {entry.water ? '✓' : '✗'}
                      </span>
                      <span>Water</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.fruitsVeggies ? '#4a7c59' : '#dc3545' }}>
                        {entry.fruitsVeggies ? '✓' : '✗'}
                      </span>
                      <span>Fruits/Veggies</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.nutritionChoice ? '#4a7c59' : '#dc3545' }}>
                        {entry.nutritionChoice ? '✓' : '✗'}
                      </span>
                      <span>Nutrition Choice</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.rejuvenation ? '#4a7c59' : '#dc3545' }}>
                        {entry.rejuvenation ? '✓' : '✗'}
                      </span>
                      <span>Rejuvenation</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: entry.workout !== 'none' ? '#4a7c59' : '#dc3545' }}>
                        {entry.workout !== 'none' ? '✓' : '✗'}
                      </span>
                      <span>Workout ({entry.workout})</span>
                    </div>
                  </div>
                  
                  {entry.extraWorkout && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                      <span style={{ color: '#4a7c59' }}>✓</span>
                      <span>Extra Workout</span>
                    </div>
                  )}
                  
                  {entry.weeklyBonus && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                      <span style={{ color: '#4a7c59' }}>✓</span>
                      <span>Weekly Bonus: {entry.weeklyBonus}</span>
                    </div>
                  )}
                  
                  {/* Special Events */}
                  {Object.entries(entry.specialEvents).some(([key, value]) => value) && (
                    <div style={{ marginTop: '10px', padding: '8px', backgroundColor: '#b376f5', borderRadius: '4px' }}>
                      <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#6c757d', marginBottom: '5px' }}>Special Events:</div>
                      {Object.entries(entry.specialEvents).map(([key, value]) => 
                        value && (
                          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
                            <span style={{ color: '#4a7c59' }}>✓</span>
                            <span style={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientProgress;
