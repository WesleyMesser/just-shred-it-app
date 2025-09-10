import React from 'react';

const Dashboard = ({ user, userRole, onStartDailyTracker, onViewProgress, onViewClients, onTeamRankings, onTeamProgress, onLogout }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '20px auto', 
      padding: '20px', 
      border: '2px solid #007bff', 
      borderRadius: '12px', 
      backgroundColor: 'white',
      color: 'black', 
      maxWidth: '800px',
      width: '100%',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ 
        color: '#007bff', 
        marginBottom: '10px', 
        fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
        textAlign: 'center',
        wordBreak: 'break-word'
      }}>
        Welcome back, {user.email}!
      </h1>
      <p style={{ 
        marginBottom: '20px', 
        fontSize: 'clamp(1rem, 3vw, 1.1rem)',
        textAlign: 'center'
      }}>
        You're logged in as a <strong>{userRole}</strong>
      </p>
      
      {userRole === 'client' && (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#28a745', marginBottom: '20px' }}>Ready to track your daily habits?</h2>
          <button onClick={onStartDailyTracker}
                  style={{ padding: '15px 30px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginBottom: '20px' }}>
            Start Daily Habit Tracker
          </button>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '15px', 
            justifyContent: 'center', 
            width: '100%',
            maxWidth: '500px'
          }}>
            <button onClick={onViewProgress}
                    style={{ 
                      padding: '12px 20px', 
                      backgroundColor: '#17a2b8', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px'
                    }}>
              View My Progress
            </button>
            <button onClick={onTeamRankings}
                    style={{ 
                      padding: '12px 20px', 
                      backgroundColor: '#ffc107', 
                      color: 'black', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px'
                    }}>
              Team Rankings
            </button>
          </div>
        </div>
      )}
      
      {userRole === 'trainer' && (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#17a2b8', marginBottom: '20px' }}>Trainer Dashboard</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '15px', 
            justifyContent: 'center', 
            width: '100%',
            maxWidth: '500px'
          }}>
            <button onClick={onViewClients}
                    style={{ 
                      padding: '12px 20px', 
                      backgroundColor: '#17a2b8', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px'
                    }}>
              View My Clients
            </button>
            <button onClick={onTeamProgress}
                    style={{ 
                      padding: '12px 20px', 
                      backgroundColor: '#28a745', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      minHeight: '44px'
                    }}>
              Team Progress
            </button>
          </div>
        </div>
      )}
      
      <button onClick={onLogout} style={{ 
        padding: '12px 24px', 
        backgroundColor: '#dc3545', 
        color: 'white', 
        border: 'none', 
        borderRadius: '6px', 
        cursor: 'pointer', 
        marginTop: '30px',
        fontSize: '1rem',
        fontWeight: 'bold',
        minHeight: '44px',
        width: '100%',
        maxWidth: '200px'
      }}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
