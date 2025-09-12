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
  onBack,
  onFetchTrainers,
  onBackToWelcome,
  selectedTrainerId,
  setSelectedTrainerId,
  availableTrainers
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

  // Determine current form type and title
  const getFormInfo = () => {
    if (showClientLogin) return { title: 'Client Sign In', subtitle: 'Welcome back to your fitness journey', type: 'client' };
    if (showTrainerLogin) return { title: 'Trainer Sign In', subtitle: 'Manage your clients and track progress', type: 'trainer' };
    if (showNewClient) return { title: 'Create Client Account', subtitle: 'Join the fitness community', type: 'client' };
    if (showNewTrainer) return { title: 'Create Trainer Account', subtitle: 'Start managing your fitness programs', type: 'trainer' };
    if (showPasswordReset) return { title: 'Reset Password', subtitle: 'Enter your email to reset your password', type: 'reset' };
    return { title: '', subtitle: '', type: '' };
  };

  const formInfo = getFormInfo();
  const isLoginForm = showClientLogin || showTrainerLogin;
  const isSignupForm = showNewClient || showNewTrainer;
  const isClientForm = showClientLogin || showNewClient;

  if (!formInfo.title) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: isDesktop ? '40px' : '30px',
        width: '100%',
        maxWidth: isDesktop ? '500px' : '400px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
        position: 'relative'
      }}>
        {/* Close button */}
        <button
          onClick={onBackToWelcome}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#718096',
            padding: '8px',
            borderRadius: '50%',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f7fafc';
            e.currentTarget.style.color = '#2d3748';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.color = '#718096';
          }}
        >
          ×
        </button>

        {/* Header */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: isClientForm ? 'linear-gradient(135deg, #6f42c1, #b376f5)' : 'linear-gradient(135deg, #8e44ad, #b376f5)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
            fontSize: '24px'
          }}>
            {isClientForm ? '💪' : '🏋️'}
          </div>
          
          <h1 style={{
            fontSize: isDesktop ? '2rem' : '1.5rem',
            fontWeight: '700',
            color: '#2d3748',
            margin: '0 0 8px 0'
          }}>
            {formInfo.title}
          </h1>
          
          <p style={{
            fontSize: '1rem',
            color: '#718096',
            margin: '0',
            lineHeight: '1.5'
          }}>
            {formInfo.subtitle}
          </p>
        </div>

        {/* Messages */}
        {(message || error) && (
          <div style={{
            padding: '16px',
            borderRadius: '12px',
            marginBottom: '24px',
            background: error ? '#fed7d7' : '#c6f6d5',
            color: error ? '#c53030' : '#2f855a',
            fontSize: '0.9rem',
            border: `1px solid ${error ? '#feb2b2' : '#9ae6b4'}`
          }}>
            {error || message}
          </div>
        )}

        {/* Forms */}
        <form onSubmit={(e) => {
          e.preventDefault();
          if (isLoginForm) {
            onLogin(isLoginForm ? loginEmail : email, isLoginForm ? loginPassword : password, formInfo.type);
          } else {
            onCreateUser();
          }
        }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Email field (all forms) */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.9rem',
              fontWeight: '600',
              color: '#4a5568',
              marginBottom: '8px'
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={isLoginForm ? loginEmail : email}
              onChange={(e) => isLoginForm ? setLoginEmail(e.target.value) : setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'border-color 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>

          {/* Password field (login forms) */}
          {isLoginForm && (
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '8px'
              }}>
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          )}

          {/* Password field (signup forms) */}
          {isSignupForm && (
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '8px'
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          )}

          {/* Signup form fields */}
          {isSignupForm && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: '16px' }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '8px'
                  }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    required
                    style={{
                      width: '100%',
                      padding: '16px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      transition: 'border-color 0.2s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  />
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '8px'
                  }}>
                    Last Initial
                  </label>
                  <input
                    type="text"
                    value={lastInitial}
                    onChange={(e) => setLastInitial(e.target.value)}
                    placeholder="L"
                    maxLength="1"
                    required
                    style={{
                      width: '100%',
                      padding: '16px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      transition: 'border-color 0.2s ease',
                      textAlign: 'center',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  />
                </div>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#4a5568',
                  marginBottom: '8px'
                }}>
                  Team Name
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter your team name"
                  required
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = isClientForm ? '#6f42c1' : '#8e44ad'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              {/* Trainer selection for new clients */}
              {showNewClient && (
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#4a5568',
                    marginBottom: '8px'
                  }}>
                    Select Your Trainer
                  </label>
                  <select
                    value={selectedTrainerId}
                    onChange={(e) => setSelectedTrainerId(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '16px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      transition: 'border-color 0.2s ease',
                      background: 'white',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#6f42c1'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  >
                    <option value="">Choose a trainer...</option>
                    {availableTrainers.map(trainer => (
                      <option key={trainer.id} value={trainer.id}>
                        {trainer.firstName} {trainer.lastInitial}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}

          {/* Password reset form */}
          {showPasswordReset && (
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: '#4a5568',
                marginBottom: '8px'
              }}>
                Email Address
              </label>
              <input
                type="email"
                value={recoveryEmailAddress}
                onChange={(e) => setRecoveryEmailAddress(e.target.value)}
                placeholder="Enter your email"
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#6f42c1'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          )}

          {/* Submit button */}
          <button
            type={showPasswordReset ? 'button' : 'submit'}
            onClick={showPasswordReset ? () => onPasswordReset(recoveryEmailAddress) : undefined}
            disabled={isLoading || loggingIn}
            style={{
              background: isClientForm ? 'linear-gradient(135deg, #6f42c1, #b376f5)' : 'linear-gradient(135deg, #8e44ad, #b376f5)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: isLoading || loggingIn ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              opacity: isLoading || loggingIn ? 0.7 : 1,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
            }}
            onMouseEnter={(e) => {
              if (!isLoading && !loggingIn) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading && !loggingIn) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
              }
            }}
          >
{isLoading || loggingIn ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                Processing...
              </div>
            ) : showPasswordReset ? 'Send Reset Email' : isLoginForm ? 'Sign In' : 'Create Account'}
          </button>

          {/* Forgot password link (login forms only) */}
          {isLoginForm && (
            <button
              type="button"
              onClick={onPasswordReset}
              style={{
                background: 'none',
                border: 'none',
                color: isClientForm ? '#6f42c1' : '#8e44ad',
                fontSize: '0.9rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: '8px 0',
                alignSelf: 'flex-start'
              }}
            >
              Forgot your password?
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginForms;