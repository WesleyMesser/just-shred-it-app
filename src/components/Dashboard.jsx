import React from 'react';

const Dashboard = ({ user, userRole, onStartDailyTracker, onViewProgress, onViewClients, onTeamRankings, onTeamProgress, onLogout }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px 0', padding: '30px', border: '2px solid #007bff', borderRadius: '12px', backgroundColor: '#f8f9fa',
         color: 'black', maxWidth: '800px', margin: '20px auto' }}>
      <h1 style={{ color: '#007bff', marginBottom: '10px' }}>Welcome back, {user.email}!</h1>
      <p style={{ marginBottom: '20px', fontSize: '18px' }}>You're logged in as a <strong>{userRole}</strong></p>
      
      {userRole === 'client' && (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#28a745', marginBottom: '20px' }}>Ready to track your daily habits?</h2>
          <button onClick={onStartDailyTracker}
                  style={{ padding: '15px 30px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginBottom: '20px' }}>
            Start Daily Habit Tracker
          </button>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={onViewProgress}
                    style={{ padding: '12px 24px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              View My Progress
            </button>
                <button onClick={onTeamRankings}
                        style={{ padding: '12px 24px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '6px', cursor: 'pointer' }} >
                  Team Rankings
                </button>
          </div>
        </div>
      )}
      
      {userRole === 'trainer' && (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#17a2b8', marginBottom: '20px' }}>Trainer Dashboard</h2>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={onViewClients}
                    style={{ padding: '12px 24px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              View My Clients
            </button>
            <button onClick={onTeamProgress}
                    style={{ padding: '12px 24px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              Team Progress
            </button>
          </div>
        </div>
      )}
      
      <button onClick={onLogout} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '30px' }}>Logout</button>
    </div>
  );
};

export default Dashboard;
