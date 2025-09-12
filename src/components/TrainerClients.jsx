import React from 'react';

const TrainerClients = ({ clients, onBack }) => {
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate client statistics
  const calculateClientStats = (client) => {
    const totalPoints = client.entries.reduce((sum, entry) => sum + entry.totalPoints, 0);
    const averagePoints = client.entries.length > 0 ? Math.round(totalPoints / client.entries.length) : 0;
    const bestDay = client.entries.length > 0 ? Math.max(...client.entries.map(entry => entry.totalPoints)) : 0;
    const streak = calculateStreak(client.entries);
    const lastEntry = client.entries.length > 0 ? client.entries[0] : null;
    
    return {
      totalPoints,
      averagePoints,
      bestDay,
      streak,
      entryCount: client.entries.length,
      lastEntry
    };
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

  const clientsWithStats = clients.map(client => ({
    ...client,
    stats: calculateClientStats(client)
  }));

  // Sort clients by total points (highest first)
  clientsWithStats.sort((a, b) => b.stats.totalPoints - a.stats.totalPoints);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '20px 0', 
      padding: isDesktop ? '30px' : '20px', 
      border: '2px solid #1e3a2e', 
      borderRadius: '12px', 
      backgroundColor: '#b376f5', 
      color: 'white',
      maxWidth: isDesktop ? '1200px' : '100%',
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <h2 style={{ color: '#a8d5ba', margin: 0 }}>My Clients</h2>
        <button onClick={onBack}
                style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          ← Back to Dashboard
        </button>
      </div>
      
      {clientsWithStats.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#6c757d' }}>No clients found</h3>
          <p>Clients need to register and start tracking their habits to appear here.</p>
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '1200px' }}>
          {/* Summary Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Total Clients</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>{clientsWithStats.length}</p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Total Points</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>
                {clientsWithStats.reduce((sum, client) => sum + client.stats.totalPoints, 0)}
              </p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Most Active</h3>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#155724', margin: 0 }}>
                {clientsWithStats[0]?.firstName || 'N/A'}
              </p>
            </div>
            <div style={{ backgroundColor: '#2d5a3d', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '2px solid #1e3a2e' }}>
              <h3 style={{ color: '#a8d5ba', margin: '0 0 10px 0' }}>Avg Points/Client</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#a8d5ba', margin: 0 }}>
                {Math.round(clientsWithStats.reduce((sum, client) => sum + client.stats.totalPoints, 0) / clientsWithStats.length) || 0}
              </p>
            </div>
          </div>

          {/* Clients Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
            {clientsWithStats.map((client, index) => (
              <div key={client.id} style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', border: '1px solid #dee2e6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 style={{ color: '#28a745', margin: 0, fontSize: '20px' }}>
                    #{index + 1} {client.firstName} {client.lastInitial}
                  </h3>
                  <span style={{ backgroundColor: '#28a745', color: 'white', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                    {client.teamName}
                  </span>
                </div>
                
                <div style={{ marginBottom: '15px' }}>
                  <p style={{ margin: '5px 0', fontSize: '16px' }}>
                    <strong>Email:</strong> {client.email}
                  </p>
                  <p style={{ margin: '5px 0', fontSize: '16px' }}>
                    <strong>Last Entry:</strong> {client.stats.lastEntry ? client.stats.lastEntry.date : 'No entries yet'}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '15px' }}>
                  <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#b376f5', borderRadius: '6px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#28a745' }}>{client.stats.totalPoints}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>Total Points</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#b376f5', borderRadius: '6px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#17a2b8' }}>{client.stats.averagePoints}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>Average</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#b376f5', borderRadius: '6px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ffc107' }}>{client.stats.bestDay}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>Best Day</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#b376f5', borderRadius: '6px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#dc3545' }}>{client.stats.streak}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>Day Streak</div>
                  </div>
                </div>

                <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#e9ecef', borderRadius: '6px' }}>
                  <span style={{ fontSize: '14px', color: '#6c757d' }}>
                    {client.stats.entryCount} entries submitted
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Motivational Message */}
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#d1ecf1', borderRadius: '8px', border: '1px solid #bee5eb', textAlign: 'center' }}>
            <p style={{ margin: 0, color: '#0c5460', fontWeight: 'bold' }}>
              {clientsWithStats.length > 0 
                ? `Great job managing ${clientsWithStats.length} client${clientsWithStats.length === 1 ? '' : 's'}! Keep up the excellent work! 💪`
                : "No clients yet. Encourage people to join your fitness program!"
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerClients;
