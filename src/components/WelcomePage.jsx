import React from 'react';

const WelcomePage = ({ onClientLogin, onTrainerLogin, onNewClient, onNewTrainer }) => {
  return (
    <>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <h2>Welcome to Just Shred It!</h2>
        <p>Select an option below to get started</p>
      </div>

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', margin: '20px 0' }}>
        {/* Client Side Buttons - Left */}
        <div style={{ flex: 1, textAlign: 'center', borderRight: '2px solid #e0e0e0', paddingRight: '20px' }}>
          <h3 style={{ color: '#007bff', marginBottom: '15px' }}>Client Portal</h3>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <button onClick={onClientLogin}
                    style={{ padding: '10px 20px', margin: '5px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '150px' }}>
              Client Login
            </button>
            <button onClick={onNewClient}
                    style={{ padding: '10px 20px', margin: '5px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '150px' }}>
              New Client
            </button>
          </div>
        </div>
        
        {/* Trainer Side Buttons - Right */}
        <div style={{ flex: 1, textAlign: 'center', paddingLeft: '20px' }}>
          <h3 style={{ color: '#17a2b8', marginBottom: '15px' }}>Trainer Portal</h3>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <button onClick={onTrainerLogin}
                    style={{ padding: '10px 20px', margin: '5px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '150px' }}>
              Trainer Login
            </button>
            <button onClick={onNewTrainer}
                    style={{ padding: '10px 20px', margin: '5px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '150px' }}>
              New Trainer
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default WelcomePage;
