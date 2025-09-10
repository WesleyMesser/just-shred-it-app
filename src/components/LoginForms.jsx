import React from 'react';

const LoginForms = ({ 
  showClientLogin, 
  showTrainerLogin, 
  showNewClient, 
  showNewTrainer, 
  showPasswordReset,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  firstName,
  setFirstName,
  lastInitial,
  setLastInitial,
  teamName,
  setTeamName,
  email,
  setEmail,
  password,
  setPassword,
  recoveryEmailAddress,
  setRecoveryEmailAddress,
  loggingIn,
  onLogin,
  onCreateUser,
  onPasswordReset,
  onShowPasswordReset,
  onBackToWelcome,
  selectedTrainerId,
  setSelectedTrainerId,
  availableTrainers,
  onFetchTrainers
}) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', margin: '20px 0' }}>
      {/* Client Side - Left */}
      <div style={{ flex: 1, textAlign: 'center', paddingRight: '20px', minHeight: '400px' }}>
        <h2 style={{ color: '#007bff' }}>Client Portal</h2>
        
        {/* Client Login Form */}
        {showClientLogin && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#007bff', margin: 0 }}>Client Login</h3>
              <button onClick={onBackToWelcome}
                      style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                ← Back
              </button>
            </div>
            <p>Enter your email to get started</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <input type="email" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button onClick={() => onLogin(loginEmail, loginPassword, 'client')} disabled={loggingIn}
                      style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                {loggingIn ? 'Logging in...' : 'Login as Client'}
              </button>
              <button onClick={onShowPasswordReset}
                style={{ padding: '5px 10px', margin: '5px', backgroundColor: 'transparent', color: '#007bff', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                Forgot Password?
              </button>
            </div>
          </div>
        )}
        
        {/* New Client Form */}
        {showNewClient && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#007bff', margin: 0 }}>Create New Client Account</h3>
              <button onClick={onBackToWelcome}
                      style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                ← Back
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" placeholder="Last Initial" value={lastInitial} onChange={(e) => setLastInitial(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              
              {/* Trainer Selection */}
              <div style={{ width: '250px', margin: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333' }}>
                  Select Your Trainer:
                </label>
                <select 
                  value={selectedTrainerId} 
                  onChange={(e) => setSelectedTrainerId(e.target.value)}
                  onFocus={onFetchTrainers}
                  style={{ padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '4px' }}
                >
                  <option value="">Choose a trainer...</option>
                  {availableTrainers.map((trainer) => (
                    <option key={trainer.id} value={trainer.id}>
                      {trainer.firstName} {trainer.lastInitial} ({trainer.email})
                    </option>
                  ))}
                </select>
              </div>
              
              <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button onClick={onCreateUser} style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Create Client Account
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Trainer Section - Right Side */}
      <div style={{ flex: 1, textAlign: 'center', paddingLeft: '20px', minHeight: '400px' }}>
        <h2 style={{ color: '#17a2b8' }}>Trainer Portal</h2>
        
        {/* Trainer Login Form */}
        {showTrainerLogin && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#17a2b8', margin: 0 }}>Trainer Login</h3>
              <button onClick={onBackToWelcome}
                      style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                ← Back
              </button>
            </div>
            <p>Enter your credentials</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <input type="email" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button onClick={() => onLogin(loginEmail, loginPassword, 'trainer')} disabled={loggingIn}
                      style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }} >
                {loggingIn ? 'Logging in...' : 'Login as Trainer'}
              </button>
              <button onClick={onShowPasswordReset}
                      style={{ padding: '5px 10px', margin: '5px', backgroundColor: 'transparent', color: '#17a2b8', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                Forgot Password?
              </button>
            </div>
          </div>
        )}
        
        {/* New Trainer Form */}
        {showNewTrainer && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#17a2b8', margin: 0 }}>Create New Trainer Account</h3>
              <button onClick={onBackToWelcome}
                      style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                ← Back
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" placeholder="Last Initial" value={lastInitial} onChange={(e) => setLastInitial(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="text" placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                     style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button onClick={onCreateUser} style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Create Trainer Account
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginForms;
