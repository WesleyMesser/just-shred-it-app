import { db, auth } from './firebase';
import { collection, addDoc, doc, getDoc, setDoc, getDocs } from 'firebase/firestore';
import { sendPasswordResetEmail, signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword } from 'firebase/auth';
import { useState, useEffect } from 'react';
import './App.css';

// Import components
import WelcomePage from './components/WelcomePage';
import LoginForms from './components/LoginForms';
import Dashboard from './components/Dashboard';
import DailyTracker from './components/DailyTracker';
import ClientProgress from './components/ClientProgress';
import TeamRankings from './components/TeamRankings';
import TrainerClients from './components/TrainerClients';
import TeamProgress from './components/TeamProgress';

function App() {
  // State management
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [message, setMessage] = useState('');
  
  // UI state
  const [showWelcome, setShowWelcome] = useState(true);
  const [showClientLogin, setShowClientLogin] = useState(false);
  const [showTrainerLogin, setShowTrainerLogin] = useState(false);
  const [showNewClient, setShowNewClient] = useState(false);
  const [showNewTrainer, setShowNewTrainer] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showDailyTracker, setShowDailyTracker] = useState(false);
  const [showPasswordReset, setShowPasswordReset] = useState(false);
  const [showClientProgress, setShowClientProgress] = useState(false);
  const [clientEntries, setClientEntries] = useState([]);
  const [showTeamRankings, setShowTeamRankings] = useState(false);
  const [teamData, setTeamData] = useState([]);
  const [showTrainerClients, setShowTrainerClients] = useState(false);
  const [showTeamProgress, setShowTeamProgress] = useState(false);
  const [trainerClients, setTrainerClients] = useState([]);
  const [selectedTrainerId, setSelectedTrainerId] = useState('');
  const [availableTrainers, setAvailableTrainers] = useState([]);
  
  // Form data
  const [firstName, setFirstName] = useState('');
  const [lastInitial, setLastInitial] = useState('');
  const [teamName, setTeamName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [recoveryEmailAddress, setRecoveryEmailAddress] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  
  // Daily tracker data
  const [dailyDate, setDailyDate] = useState(new Date().toISOString().split('T')[0]);
  const [satiety, setSatiety] = useState(5);
  const [water, setWater] = useState(false);
  const [fruitsVeggies, setFruitsVeggies] = useState(false);
  const [nutritionChoice, setNutritionChoice] = useState(false);
  const [rejuvenation, setRejuvenation] = useState(false);
  const [workout, setWorkout] = useState('none');
  const [extraWorkout, setExtraWorkout] = useState(false);
  const [weeklyBonus, setWeeklyBonus] = useState('');
  const [specialEvents, setSpecialEvents] = useState({
    kickoff: false,
    sleepLecture: false,
    nutritionLecture: false,
    acupunctureLecture: false,
    meditationWorkshop: false
  });

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('Auth state changed:', user ? 'User logged in' : 'User logged out');
      console.log('User object:', user);
      if (user) {
        setUser(user);
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const role = userDoc.data().role;
            console.log('User role:', role);
            setUserRole(role);
            setShowDashboard(true);
          }
        } catch (error) {
          console.error('Error getting user role:', error);
        }
      } else {
        console.log('Setting user to null, hiding dashboard');
        setUser(null);
        setUserRole(null);
        setShowDashboard(false);
        setShowDailyTracker(false);
        setShowClientProgress(false);
        setShowTeamRankings(false);
        setShowTrainerClients(false);
        setShowTeamProgress(false);
        setClientEntries([]);
        setTeamData([]);
        setTrainerClients([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Functions
  const fetchAvailableTrainers = async () => {
    try {
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      
      const trainers = [];
      usersSnapshot.forEach((doc) => {
        const userData = doc.data();
        if (userData.role === 'trainer') {
          trainers.push({
            id: doc.id,
            firstName: userData.firstName,
            lastInitial: userData.lastInitial,
            email: userData.email
          });
        }
      });
      
      setAvailableTrainers(trainers);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    }
  };

  const createUser = async () => {
    setMessage('Creating account...');
    try {
      let userRole = 'client';
      let trainerId = null;
      
      if (showNewTrainer) {
        userRole = 'trainer';
      } else if (showNewClient && selectedTrainerId) {
        trainerId = selectedTrainerId;
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      const userData = {
        firstName: firstName,
        lastInitial: lastInitial,
        teamName: teamName,
        timestamp: new Date(),
        role: userRole,
        email: email,
        uid: user.uid
      };
      
      // Add trainerId for clients
      if (trainerId) {
        userData.trainerId = trainerId;
      }
      
      await setDoc(doc(db, 'users', user.uid), userData);
      setMessage(`${userRole.charAt(0).toUpperCase() + userRole.slice(1)} account created successfully!`);
      
      // Clear form
      setFirstName('');
      setLastInitial('');
      setTeamName('');
      setEmail('');
      setPassword('');
      setSelectedTrainerId('');
      
      setTimeout(() => {
        setShowWelcome(true);
        setShowClientLogin(false);
        setShowTrainerLogin(false);
        setShowNewClient(false);
        setShowNewTrainer(false);
        setMessage('');
      }, 3000);
      
    } catch (error) {
      setMessage(`Error creating account: ${error.message}`);
    }
  };

  const loginUser = async (email, password, role) => {
    setLoggingIn(true);
    setMessage(`Logging in as ${role}...`);
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.role === role) {
          setMessage(`Welcome back, ${userData.firstName}!`);
          setTimeout(() => {
            setShowWelcome(false);
            setShowClientLogin(false);
            setShowTrainerLogin(false);
            setShowNewClient(false);
            setShowNewTrainer(false);
            setShowDashboard(true);
            setMessage('');
          }, 3000);
        } else {
          setMessage(`This account is registered as a ${userData.role}, not a ${role}.`);
          await signOut(auth);
        }
      }
    } catch (error) {
      setMessage(`Login failed: ${error.message}`);
    }
    
    setLoggingIn(false);
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
      
      // Clear all view states on logout
      setUser(null);
      setUserRole(null);
      setShowWelcome(true);
      setShowDashboard(false);
      setShowDailyTracker(false);
      setShowClientProgress(false);
      setShowTeamRankings(false);
      setShowTrainerClients(false);
      setShowTeamProgress(false);
      setClientEntries([]);
      setTeamData([]);
      setTrainerClients([]);
      
      setMessage('Logged out successfully');
    } catch (error) {
      setMessage(`Logout failed: ${error.message}`);
    }
  };

  const resetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, recoveryEmailAddress);
      setMessage('Password reset email sent! Check your inbox.');
      setRecoveryEmailAddress('');
      setShowPasswordReset(false);
    } catch (error) {
      setMessage(`Error sending reset email: ${error.message}`);
    }
  };

  const calculateDailyPoints = () => {
    let points = 0;
    if (satiety >= 3 && satiety <= 6) points += 30;
    if (water) points += 30;
    if (fruitsVeggies) points += 30;
    if (nutritionChoice) points += 20;
    if (rejuvenation) points += 20;
    if (workout === 'team') points += 40;
    if (workout === 'other') points += 20;
    if (extraWorkout) points += 10;
    if (weeklyBonus) points += 10;
    if (specialEvents.kickoff) points += 10;
    if (specialEvents.sleepLecture) points += 10;
    if (specialEvents.nutritionLecture) points += 10;
    if (specialEvents.acupunctureLecture) points += 10;
    if (specialEvents.meditationWorkshop) points += 10;
    return points;
  };

  const submitDailyEntry = async () => {
    if (!user) return;
    
    setMessage('Saving daily entry...');
    
    try {
      const dailyData = {
        date: dailyDate,
        satiety: satiety,
        water: water,
        fruitsVeggies: fruitsVeggies,
        nutritionChoice: nutritionChoice,
        rejuvenation: rejuvenation,
        workout: workout,
        extraWorkout: extraWorkout,
        weeklyBonus: weeklyBonus,
        specialEvents: specialEvents,
        totalPoints: calculateDailyPoints(),
        timestamp: new Date(),
        userId: user.uid,
        userEmail: user.email
      };
      
      await addDoc(collection(db, 'users', user.uid, 'daily_entries'), dailyData);
      setMessage(`Daily entry saved successfully! Total points: ${dailyData.totalPoints}`);
      
      // Clear form
      setDailyDate(new Date().toISOString().split('T')[0]);
      setSatiety(5);
      setWater(false);
      setFruitsVeggies(false);
      setNutritionChoice(false);
      setRejuvenation(false);
      setWorkout('none');
      setExtraWorkout(false);
      setWeeklyBonus('');
      setSpecialEvents({
        kickoff: false,
        sleepLecture: false,
        nutritionLecture: false,
        acupunctureLecture: false,
        meditationWorkshop: false
      });
      
      setTimeout(() => {
        setShowDashboard(true);
        setMessage('');
      }, 2000);
      
    } catch (error) {
      setMessage(`Error saving daily entry: ${error.message}`);
    }
  };

  const validateDailyEntry = () => {
    if (!dailyDate) {
      setMessage('Please select a date');
      return false;
    }
    if (satiety < 1 || satiety > 10) {
      setMessage('Please select a valid satiety level');
      return false;
    }
    return true;
  };

  const fetchClientProgress = async () => {
    if (!user) return;
    
    setMessage('Loading your progress...');
    
    try {
      // Get all daily entries for the current user
      const entriesRef = collection(db, 'users', user.uid, 'daily_entries');
      const entriesSnapshot = await getDocs(entriesRef);
      
      const entries = [];
      entriesSnapshot.forEach((doc) => {
        entries.push({ id: doc.id, ...doc.data() });
      });
      
      // Sort by date (newest first)
      entries.sort((a, b) => new Date(b.date) - new Date(a.date));
      
      setClientEntries(entries);
      setShowClientProgress(true);
      setMessage('');
      
    } catch (error) {
      setMessage(`Error loading progress: ${error.message}`);
    }
  };

  const fetchTeamRankings = async () => {
    setMessage('Loading team rankings...');
    
    try {
      // Get all users with role 'client'
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      
      const clients = [];
      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        if (userData.role === 'client') {
          // Get daily entries for this client
          const entriesRef = collection(db, 'users', userDoc.id, 'daily_entries');
          const entriesSnapshot = await getDocs(entriesRef);
          
          const entries = [];
          entriesSnapshot.forEach((doc) => {
            entries.push({ id: doc.id, ...doc.data() });
          });
          
          clients.push({
            id: userDoc.id,
            ...userData,
            entries: entries
          });
        }
      }
      
      setTeamData(clients);
      setShowTeamRankings(true);
      setMessage('');
      
    } catch (error) {
      setMessage(`Error loading team rankings: ${error.message}`);
    }
  };

  const fetchTrainerClients = async () => {
    if (!user) return;
    
    setMessage('Loading your clients...');
    
    try {
      // Get all users with role 'client' and trainerId matching current trainer
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      
      const clients = [];
      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        if (userData.role === 'client' && userData.trainerId === user.uid) {
          // Get daily entries for this client
          const entriesRef = collection(db, 'users', userDoc.id, 'daily_entries');
          const entriesSnapshot = await getDocs(entriesRef);
          
          const entries = [];
          entriesSnapshot.forEach((doc) => {
            entries.push({ id: doc.id, ...doc.data() });
          });
          
          clients.push({
            id: userDoc.id,
            ...userData,
            entries: entries
          });
        }
      }
      
      setTrainerClients(clients);
      setShowTrainerClients(true);
      setMessage('');
      
    } catch (error) {
      setMessage(`Error loading clients: ${error.message}`);
    }
  };

  const fetchTeamProgress = async () => {
    if (!user) return;
    
    setMessage('Loading team progress...');
    
    try {
      // Get all users with role 'client' and trainerId matching current trainer
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      
      const clients = [];
      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        if (userData.role === 'client' && userData.trainerId === user.uid) {
          // Get daily entries for this client
          const entriesRef = collection(db, 'users', userDoc.id, 'daily_entries');
          const entriesSnapshot = await getDocs(entriesRef);
          
          const entries = [];
          entriesSnapshot.forEach((doc) => {
            entries.push({ id: doc.id, ...doc.data() });
          });
          
          clients.push({
            id: userDoc.id,
            ...userData,
            entries: entries
          });
        }
      }
      
      setTeamData(clients);
      setShowTeamProgress(true);
      setMessage('');
      
    } catch (error) {
      setMessage(`Error loading team progress: ${error.message}`);
    }
  };

  // Navigation handlers
  const handleClientLogin = () => {
    setShowClientLogin(true);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(false);
  };

  const handleTrainerLogin = () => {
    setShowClientLogin(false);
    setShowTrainerLogin(true);
    setShowNewClient(false);
    setShowNewTrainer(false);
  };

  const handleNewClient = () => {
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(true);
    setShowNewTrainer(false);
  };

  const handleNewTrainer = () => {
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(true);
  };

  const handleBackToWelcome = () => {
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(false);
    setShowPasswordReset(false);
  };

  // Debug logging
  console.log('Render state:', {
    user: user ? 'logged in' : 'not logged in',
    userRole,
    showDashboard,
    showClientLogin,
    showTrainerLogin,
    showNewClient,
    showNewTrainer
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <h1 style={{ 
        textAlign: 'center', 
        padding: '20px', 
        margin: '0', 
        backgroundColor: '#007bff', 
        color: 'white',
        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
        fontWeight: 'bold'
      }}>
        Just Shred It
      </h1>
      
      {/* Show welcome page when not logged in and no specific form is showing */}
      {!user && !showClientLogin && !showTrainerLogin && !showNewClient && !showNewTrainer && (
        <WelcomePage 
          onClientLogin={handleClientLogin}
          onTrainerLogin={handleTrainerLogin}
          onNewClient={handleNewClient}
          onNewTrainer={handleNewTrainer}
        />
      )}

      {/* Show login forms when not logged in and any form is showing */}
      {!user && (showClientLogin || showTrainerLogin || showNewClient || showNewTrainer) && (
        <LoginForms
          showClientLogin={showClientLogin}
          showTrainerLogin={showTrainerLogin}
          showNewClient={showNewClient}
          showNewTrainer={showNewTrainer}
          showPasswordReset={showPasswordReset}
          loginEmail={loginEmail}
          setLoginEmail={setLoginEmail}
          loginPassword={loginPassword}
          setLoginPassword={setLoginPassword}
          firstName={firstName}
          setFirstName={setFirstName}
          lastInitial={lastInitial}
          setLastInitial={setLastInitial}
          teamName={teamName}
          setTeamName={setTeamName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          recoveryEmailAddress={recoveryEmailAddress}
          setRecoveryEmailAddress={setRecoveryEmailAddress}
          loggingIn={loggingIn}
          onLogin={loginUser}
          onCreateUser={createUser}
          onPasswordReset={resetPassword}
          onShowPasswordReset={() => setShowPasswordReset(true)}
          onBackToWelcome={handleBackToWelcome}
          selectedTrainerId={selectedTrainerId}
          setSelectedTrainerId={setSelectedTrainerId}
          availableTrainers={availableTrainers}
          onFetchTrainers={fetchAvailableTrainers}
        />
      )}

      {/* Show dashboard when logged in and showDashboard is true */}
      {user && showDashboard && (
        <Dashboard
          user={user}
          userRole={userRole}
          onStartDailyTracker={() => setShowDailyTracker(true)}
          onViewProgress={fetchClientProgress}
          onViewClients={fetchTrainerClients}
          onTeamRankings={fetchTeamRankings}
          onTeamProgress={fetchTeamProgress}
          onLogout={logoutUser}
        />
      )}

      {/* Show daily tracker when logged in as client and showDailyTracker is true */}
      {user && userRole === 'client' && showDailyTracker && (
        <DailyTracker
          dailyDate={dailyDate}
          setDailyDate={setDailyDate}
          satiety={satiety}
          setSatiety={setSatiety}
          water={water}
          setWater={setWater}
          fruitsVeggies={fruitsVeggies}
          setFruitsVeggies={setFruitsVeggies}
          nutritionChoice={nutritionChoice}
          setNutritionChoice={setNutritionChoice}
          rejuvenation={rejuvenation}
          setRejuvenation={setRejuvenation}
          workout={workout}
          setWorkout={setWorkout}
          extraWorkout={extraWorkout}
          setExtraWorkout={setExtraWorkout}
          weeklyBonus={weeklyBonus}
          setWeeklyBonus={setWeeklyBonus}
          specialEvents={specialEvents}
          setSpecialEvents={setSpecialEvents}
          calculateDailyPoints={calculateDailyPoints}
          onSubmit={() => { if (validateDailyEntry()) submitDailyEntry(); }}
          onBack={() => setShowDailyTracker(false)}
        />
      )}

      {/* Show client progress when logged in as client and showClientProgress is true */}
      {user && userRole === 'client' && showClientProgress && (
        <ClientProgress
          entries={clientEntries}
          onBack={() => setShowClientProgress(false)}
        />
      )}

      {/* Show team rankings when logged in as client and showTeamRankings is true */}
      {user && userRole === 'client' && showTeamRankings && (
        <TeamRankings
          teamData={teamData}
          onBack={() => setShowTeamRankings(false)}
        />
      )}

      {/* Show trainer clients when logged in as trainer and showTrainerClients is true */}
      {user && userRole === 'trainer' && showTrainerClients && (
        <TrainerClients
          clients={trainerClients}
          onBack={() => setShowTrainerClients(false)}
        />
      )}

      {/* Show team progress when logged in as trainer and showTeamProgress is true */}
      {user && userRole === 'trainer' && showTeamProgress && (
        <TeamProgress
          teamData={teamData}
          onBack={() => setShowTeamProgress(false)}
        />
      )}

      {/* Message Display */}
      {message && (
        <p style={{ margin: '10px', padding: '10px', backgroundColor: message.includes('Error') ? '#ffebee' : '#e8f5e8', borderRadius: '4px', textAlign: 'center',
                    color: message.includes('Error') ? '#721c24' : '#155724', fontWeight: 'bold' }}>
          {message}
        </p>
      )}

      {/* Password Reset Form - Only show when not logged in */}
      {!user && showPasswordReset && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '400px', marginBottom: '15px' }}>
            <h3 style={{ color: '#dc3545', margin: 0 }}>Reset Password</h3>
            <button onClick={handleBackToWelcome}
                    style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              ← Back
            </button>
          </div>
          <input type="email" placeholder="Enter your email for password reset" value={recoveryEmailAddress} onChange={(e) => setRecoveryEmailAddress(e.target.value)}
                 style={{ padding: '10px', margin: '10px', width: '250px', border: '1px solid #ccc', borderRadius: '4px' }} />
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button onClick={resetPassword}
                    style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Send Reset Email
            </button>
            <button onClick={() => setShowPasswordReset(false)}
                    style={{ padding: '10px 20px', margin: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
      </div>
      )}
    </div>
  );
}

export default App;