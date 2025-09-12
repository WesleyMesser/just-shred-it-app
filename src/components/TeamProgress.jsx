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

  // Calculate comprehensive team statistics
  const calculateTeamStats = () => {
    if (!teamData || teamData.length === 0) {
      return {
        totalClients: 0,
        totalPoints: 0,
        averagePoints: 0,
        totalEntries: 0,
        averageEntriesPerClient: 0,
        mostActiveClient: null,
        bestSingleDay: 0,
        teamStreak: 0,
        recentActivity: 0,
        teamPerformance: 'No data'
      };
    }

    const totalClients = teamData.length;
    const totalPoints = teamData.reduce((sum, client) => sum + client.entries.reduce((clientSum, entry) => clientSum + entry.totalPoints, 0), 0);
    const totalEntries = teamData.reduce((sum, client) => sum + client.entries.length, 0);
    const averagePoints = totalEntries > 0 ? Math.round(totalPoints / totalEntries) : 0;
    const averageEntriesPerClient = totalClients > 0 ? Math.round(totalEntries / totalClients) : 0;

    // Find most active client
    const clientsWithStats = teamData.map(client => ({
      ...client,
      totalPoints: client.entries.reduce((sum, entry) => sum + entry.totalPoints, 0),
      entryCount: client.entries.length
    })).sort((a, b) => b.totalPoints - a.totalPoints);

    const mostActiveClient = clientsWithStats[0];

    // Find best single day across all clients
    const bestSingleDay = Math.max(...teamData.flatMap(client => client.entries.map(entry => entry.totalPoints)), 0);

    // Calculate team streak (consecutive days with at least one entry)
    const allEntries = teamData.flatMap(client => 
      client.entries.map(entry => ({ ...entry, clientName: `${client.firstName} ${client.lastInitial}` }))
    ).sort((a, b) => new Date(b.date) - new Date(a.date));

    let teamStreak = 0;
    let currentDate = new Date();
    const processedDates = new Set();

    for (const entry of allEntries) {
      const entryDate = new Date(entry.date);
      const dateKey = entryDate.toDateString();
      
      if (!processedDates.has(dateKey)) {
        processedDates.add(dateKey);
        const daysDiff = Math.floor((currentDate - entryDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === teamStreak) {
          teamStreak++;
          currentDate = entryDate;
        } else {
          break;
        }
      }
    }

    // Calculate recent activity (entries in last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentActivity = allEntries.filter(entry => new Date(entry.date) >= sevenDaysAgo).length;

    // Determine team performance level
    let teamPerformance = 'Getting Started';
    if (averagePoints >= 100) teamPerformance = 'Excellent';
    else if (averagePoints >= 80) teamPerformance = 'Great';
    else if (averagePoints >= 60) teamPerformance = 'Good';
    else if (averagePoints >= 40) teamPerformance = 'Fair';

    return {
      totalClients,
      totalPoints,
      averagePoints,
      totalEntries,
      averageEntriesPerClient,
      mostActiveClient,
      bestSingleDay,
      teamStreak,
      recentActivity,
      teamPerformance
    };
  };

  const stats = calculateTeamStats();

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '20px 0', 
      padding: isDesktop ? '30px' : '20px', 
      border: '2px solid #6f42c1', 
      borderRadius: '12px', 
      backgroundColor: '#b376f5', 
      color: 'white',
      maxWidth: isDesktop ? '1200px' : '100%',
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <h2 style={{ color: '#6f42c1', margin: 0 }}>Team Progress Overview</h2>
        <button onClick={onBack}
                style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          ← Back to Dashboard
        </button>
      </div>
      
      {stats.totalClients === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#6c757d' }}>No team data available</h3>
          <p>Clients need to start tracking their habits to see team progress!</p>
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '1200px' }}>
          {/* Key Performance Indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Team Size</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.totalClients}</p>
            </div>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Total Points</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.totalPoints}</p>
            </div>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Avg Points/Day</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.averagePoints}</p>
            </div>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Team Streak</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.teamStreak} days</p>
            </div>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Recent Activity</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.recentActivity} entries</p>
              <p style={{ fontSize: '12px', color: '#6c757d', margin: '5px 0 0 0' }}>Last 7 days</p>
            </div>
            <div style={{ backgroundColor: '#e2e3f1', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #6f42c1' }}>
              <h3 style={{ color: '#4a4a8a', margin: '0 0 10px 0' }}>Performance</h3>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#4a4a8a', margin: 0 }}>{stats.teamPerformance}</p>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#6f42c1', margin: '0 0 15px 0' }}>Activity Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Total Entries:</span>
                <strong>{stats.totalEntries}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Avg Entries/Client:</span>
                <strong>{stats.averageEntriesPerClient}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Best Single Day:</span>
                <strong style={{ color: '#28a745' }}>{stats.bestSingleDay} points</strong>
              </div>
            </div>

            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#6f42c1', margin: '0 0 15px 0' }}>Top Performer</h3>
              {stats.mostActiveClient ? (
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>
                    {stats.mostActiveClient.firstName} {stats.mostActiveClient.lastInitial}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Total Points:</span>
                    <strong style={{ color: '#28a745' }}>{stats.mostActiveClient.totalPoints}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Entries:</span>
                    <strong>{stats.mostActiveClient.entryCount}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Team:</span>
                    <strong>{stats.mostActiveClient.teamName}</strong>
                  </div>
                </div>
              ) : (
                <p style={{ color: '#6c757d' }}>No data available</p>
              )}
            </div>
          </div>

          {/* Motivational Message */}
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e2e3f1', borderRadius: '8px', border: '1px solid #6f42c1', textAlign: 'center' }}>
            <p style={{ margin: 0, color: '#4a4a8a', fontWeight: 'bold' }}>
              {stats.totalClients > 0 
                ? `Your team is performing ${stats.teamPerformance.toLowerCase()}! Keep motivating your ${stats.totalClients} client${stats.totalClients === 1 ? '' : 's'} to reach their goals! 🎯`
                : "Start building your team! Encourage people to join your fitness program."
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamProgress;
