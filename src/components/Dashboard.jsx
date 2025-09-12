import React from 'react';

const Dashboard = ({ user, userRole, onStartDailyTracker, onViewProgress, onViewClients, onTeamRankings, onTeamProgress, onLogout }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      margin: '10px auto', 
      padding: '15px', 
      border: '2px solid #6f42c1', 
      borderRadius: '12px', 
      backgroundColor: '#f8f4ff',
      color: 'black', 
      maxWidth: '800px',
      width: '95%',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ 
        color: '#6f42c1', 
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
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h2 style={{ 
            color: '#6f42c1', 
            marginBottom: '20px',
            fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)'
          }}>
            Ready to track your daily habits?
          </h2>
          <button onClick={onStartDailyTracker}
                  style={{ 
                    padding: '15px 20px', 
                    backgroundColor: '#6f42c1', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px', 
                    cursor: 'pointer', 
                    fontSize: 'clamp(1rem, 3vw, 1.1rem)', 
                    fontWeight: 'bold', 
                    marginBottom: '20px',
                    width: '100%',
                    maxWidth: '300px',
                    minHeight: '50px'
                  }}>
            🏃‍♀️ Start Daily Habit Tracker
          </button>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '10px', 
            justifyContent: 'center', 
            width: '100%',
            maxWidth: '600px'
          }}>
            <button onClick={onViewProgress}
                    style={{ 
                      padding: '12px 15px', 
                      backgroundColor: '#8e44ad', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      fontWeight: 'bold',
                      minHeight: '44px',
                      width: '100%'
                    }}>
              📊 My Progress
            </button>
            <button onClick={onTeamRankings}
                    style={{ 
                      padding: '12px 15px', 
                      backgroundColor: '#f7dc6f', 
                      color: '#2c3e50', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      fontWeight: 'bold',
                      minHeight: '44px',
                      width: '100%'
                    }}>
              🏆 Rankings
            </button>
          </div>
        </div>
      )}
      
      {userRole === 'trainer' && (
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h2 style={{ 
            color: '#8e44ad', 
            marginBottom: '20px',
            fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)'
          }}>
            Trainer Dashboard
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '10px', 
            justifyContent: 'center', 
            width: '100%',
            maxWidth: '600px'
          }}>
            <button onClick={onViewClients}
                    style={{ 
                      padding: '12px 15px', 
                      backgroundColor: '#8e44ad', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      fontWeight: 'bold',
                      minHeight: '44px',
                      width: '100%'
                    }}>
              👥 My Clients
            </button>
            <button onClick={onTeamProgress}
                    style={{ 
                      padding: '12px 15px', 
                      backgroundColor: '#f7dc6f', 
                      color: '#2c3e50', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      fontWeight: 'bold',
                      minHeight: '44px',
                      width: '100%'
                    }}>
              📈 Team Progress
            </button>
          </div>
        </div>
      )}
      
      <button onClick={onLogout} style={{ 
        padding: '12px 20px', 
        backgroundColor: '#dc3545', 
        color: 'white', 
        border: 'none', 
        borderRadius: '6px', 
        cursor: 'pointer', 
        marginTop: '20px',
        fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
        fontWeight: 'bold',
        minHeight: '44px',
        width: '100%',
        maxWidth: '250px'
      }}>
        🚪 Logout
      </button>
    </div>
  );
};

export default Dashboard;
