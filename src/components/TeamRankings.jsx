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

  // Calculate rankings and statistics
  const calculateRankings = () => {
    if (!teamData || teamData.length === 0) return [];
    
    return teamData.map(client => {
      const totalPoints = client.entries.reduce((sum, entry) => sum + entry.totalPoints, 0);
      const averagePoints = client.entries.length > 0 ? Math.round(totalPoints / client.entries.length) : 0;
      const bestDay = client.entries.length > 0 ? Math.max(...client.entries.map(entry => entry.totalPoints)) : 0;
      const streak = calculateStreak(client.entries);
      
      return {
        ...client,
        totalPoints,
        averagePoints,
        bestDay,
        streak,
        entryCount: client.entries.length
      };
    }).sort((a, b) => b.totalPoints - a.totalPoints);
  };

  const calculateStreak = (entries) => {
    if (entries.length === 0) return 0;
    
    // Sort entries by date (newest first)
    const sortedEntries = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let streak = 0;
    let currentDate = new Date();
    
    for (const entry of sortedEntries) {
      const entryDate = new Date(entry.date);
      const daysDiff = Math.floor((currentDate - entryDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === streak) {
        streak++;
        currentDate = entryDate;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const rankings = calculateRankings();

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '20px 0', 
      padding: isDesktop ? '30px' : '20px', 
      border: '2px solid #ffc107', 
      borderRadius: '12px', 
      backgroundColor: '#b376f5', 
      color: 'white',
      maxWidth: isDesktop ? '1200px' : '100%',
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <h2 style={{ color: '#ffc107', margin: 0 }}>Team Rankings</h2>
        <button onClick={onBack}
                style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          ← Back to Dashboard
        </button>
      </div>
      
      {rankings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#6c757d' }}>No team data available</h3>
          <p>Team members need to start tracking their habits to see rankings!</p>
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '1000px' }}>
          {/* Team Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: '#fff3cd', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #ffc107' }}>
              <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>Team Members</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#856404', margin: 0 }}>{rankings.length}</p>
            </div>
            <div style={{ backgroundColor: '#fff3cd', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #ffc107' }}>
              <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>Total Team Points</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#856404', margin: 0 }}>
                {rankings.reduce((sum, client) => sum + client.totalPoints, 0)}
              </p>
            </div>
            <div style={{ backgroundColor: '#fff3cd', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #ffc107' }}>
              <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>Team Average</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#856404', margin: 0 }}>
                {Math.round(rankings.reduce((sum, client) => sum + client.totalPoints, 0) / rankings.length) || 0}
              </p>
            </div>
            <div style={{ backgroundColor: '#fff3cd', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #ffc107' }}>
              <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>Most Active</h3>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#856404', margin: 0 }}>
                {rankings[0]?.firstName || 'N/A'}
              </p>
            </div>
          </div>

          {/* Rankings Table */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ backgroundColor: '#ffc107', padding: '15px', color: '#856404' }}>
              <h3 style={{ margin: 0, textAlign: 'center' }}>Individual Rankings</h3>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#b376f5' }}>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Rank</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Team</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Total Points</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Average</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Best Day</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Entries</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {rankings.map((client, index) => (
                    <tr key={client.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                        {index === 0 && <span style={{ color: '#ffc107', fontSize: '20px' }}>🥇</span>}
                        {index === 1 && <span style={{ color: '#c0c0c0', fontSize: '20px' }}>🥈</span>}
                        {index === 2 && <span style={{ color: '#cd7f32', fontSize: '20px' }}>🥉</span>}
                        {index > 2 && <span style={{ color: '#6c757d' }}>#{index + 1}</span>}
                      </td>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>
                        {client.firstName} {client.lastInitial}
                      </td>
                      <td style={{ padding: '12px', color: '#6c757d' }}>
                        {client.teamName}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#28a745' }}>
                        {client.totalPoints}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        {client.averagePoints}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: '#17a2b8' }}>
                        {client.bestDay}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        {client.entryCount}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: '#dc3545' }}>
                        {client.streak} days
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Motivational Message */}
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#d4edda', borderRadius: '8px', border: '1px solid #c3e6cb', textAlign: 'center' }}>
            <p style={{ margin: 0, color: '#155724', fontWeight: 'bold' }}>
              {rankings.length > 0 && rankings[0].totalPoints > 0 
                ? `Keep up the great work, ${rankings[0].firstName}! You're leading the team! 🎉`
                : "Start tracking your daily habits to climb the leaderboard! 💪"
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamRankings;
