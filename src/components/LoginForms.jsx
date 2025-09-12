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
  isLoading,
  message,
  error,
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
  // Detect if we're on desktop
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth > 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Mobile-friendly input styles
  const inputStyle = {
    padding: '12px',
    margin: '8px 0',
    width: '100%',
    maxWidth: isDesktop ? '400px' : '300px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '16px', // Prevents zoom on iOS
    minHeight: '44px', // Touch-friendly
    backgroundColor: '#b376f5',
    color: 'white'
  };

  const buttonStyle = {
    padding: '12px 24px',
    margin: '8px 0',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    minHeight: '44px', // Touch-friendly
    width: '100%',
    maxWidth: '300px'
  };

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: isDesktop ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(320px, 1fr))', 
      gap: isDesktop ? '60px' : '20px', 
      margin: isDesktop ? '40px 0' : '20px 0',
      padding: isDesktop ? '0 60px' : '0 20px',
      maxWidth: isDesktop ? '1600px' : '1200px',
      margin: '20px auto',
      width: isDesktop ? '95%' : '100%'
    }}>
      {/* Client Side */}
      <div style={{ 
        textAlign: 'center', 
        padding: isDesktop ? '30px' : '20px', 
        backgroundColor: '#b376f5',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        border: '2px solid #007bff'
      }}>
        <h2 style={{ color: '#007bff', fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>Client Portal</h2>
        
        {/* Client Login Form */}
        {showClientLogin && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#007bff', margin: 0, fontSize: '1.2rem' }}>Client Login</h3>
              <button onClick={onBackToWelcome}
                      style={{ ...buttonStyle, padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', width: 'auto', minHeight: '36px' }}>
                ← Back
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Enter your credentials to get started</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <input type="email" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                     style={inputStyle} />
              <input type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)}
                     style={inputStyle} />
              <button onClick={() => onLogin(loginEmail, loginPassword, 'client')} disabled={loggingIn || isLoading}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: (loggingIn || isLoading) ? '#6c757d' : '#6f42c1', 
                        color: 'white',
                        cursor: (loggingIn || isLoading) ? 'not-allowed' : 'pointer'
                      }}>
                {loggingIn || isLoading ? 'Logging in...' : 'Login as Client'}
              </button>
              <button onClick={onShowPasswordReset}
                      style={{ ...buttonStyle, backgroundColor: 'transparent', color: '#007bff', textDecoration: 'underline', minHeight: '36px' }}>
                Forgot Password?
              </button>
            </div>
          </div>
        )}
        
        {/* New Client Form */}
        {showNewClient && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#007bff', margin: 0, fontSize: '1.2rem' }}>Create New Client Account</h3>
              <button onClick={onBackToWelcome}
                      style={{ ...buttonStyle, padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', width: 'auto', minHeight: '36px' }}>
                ← Back
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Create your client account</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                     style={inputStyle} />
              <input type="text" placeholder="Last Initial" value={lastInitial} onChange={(e) => setLastInitial(e.target.value)}
                     style={inputStyle} />
              <input type="text" placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)}
                     style={inputStyle} />
              
              {/* Trainer Selection */}
              <div style={{ width: '100%', maxWidth: '300px', margin: '8px 0' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333', textAlign: 'left' }}>
                  Select Your Trainer:
                </label>
                <select 
                  value={selectedTrainerId} 
                  onChange={(e) => setSelectedTrainerId(e.target.value)}
                  onFocus={onFetchTrainers}
                  style={inputStyle}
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
                     style={inputStyle} />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                     style={inputStyle} />
              <button onClick={onCreateUser} disabled={isLoading}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: isLoading ? '#6c757d' : '#f7dc6f', 
                        color: 'white',
                        cursor: isLoading ? 'not-allowed' : 'pointer'
                      }}>
                {isLoading ? 'Creating Account...' : 'Create Client Account'}
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Trainer Section */}
      <div style={{ 
        textAlign: 'center', 
        padding: isDesktop ? '30px' : '20px', 
        backgroundColor: '#b376f5',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        border: '2px solid #17a2b8'
      }}>
        <h2 style={{ color: '#17a2b8', fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>Trainer Portal</h2>
        
        {/* Trainer Login Form */}
        {showTrainerLogin && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#17a2b8', margin: 0, fontSize: '1.2rem' }}>Trainer Login</h3>
              <button onClick={onBackToWelcome}
                      style={{ ...buttonStyle, padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', width: 'auto', minHeight: '36px' }}>
                ← Back
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Enter your credentials</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <input type="email" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
                     style={inputStyle} />
              <input type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)}
                     style={inputStyle} />
              <button onClick={() => onLogin(loginEmail, loginPassword, 'trainer')} disabled={loggingIn || isLoading}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: (loggingIn || isLoading) ? '#6c757d' : '#8e44ad', 
                        color: 'white',
                        cursor: (loggingIn || isLoading) ? 'not-allowed' : 'pointer'
                      }}>
                {loggingIn || isLoading ? 'Logging in...' : 'Login as Trainer'}
              </button>
              <button onClick={onShowPasswordReset}
                      style={{ ...buttonStyle, backgroundColor: 'transparent', color: '#17a2b8', textDecoration: 'underline', minHeight: '36px' }}>
                Forgot Password?
              </button>
            </div>
          </div>
        )}
        
        {/* New Trainer Form */}
        {showNewTrainer && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
              <h3 style={{ color: '#17a2b8', margin: 0, fontSize: '1.2rem' }}>Create New Trainer Account</h3>
              <button onClick={onBackToWelcome}
                      style={{ ...buttonStyle, padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', width: 'auto', minHeight: '36px' }}>
                ← Back
              </button>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>Create your trainer account</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                     style={inputStyle} />
              <input type="text" placeholder="Last Initial" value={lastInitial} onChange={(e) => setLastInitial(e.target.value)}
                     style={inputStyle} />
              <input type="text" placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)}
                     style={inputStyle} />
              <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
                     style={inputStyle} />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                     style={inputStyle} />
              <button onClick={onCreateUser} disabled={isLoading}
                      style={{ 
                        ...buttonStyle, 
                        backgroundColor: isLoading ? '#6c757d' : '#f7dc6f', 
                        color: isLoading ? 'white' : '#2c3e50',
                        cursor: isLoading ? 'not-allowed' : 'pointer'
                      }}>
                {isLoading ? 'Creating Account...' : 'Create Trainer Account'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForms;