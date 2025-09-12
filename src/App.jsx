import { db, auth } from './firebase';
import { collection, addDoc, doc, getDoc, setDoc, getDocs } from 'firebase/firestore';
import { sendPasswordResetEmail, signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword } from 'firebase/auth';
import { useState, useEffect, useRef } from 'react';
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
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Minimum loading time utility
  const MIN_LOADING_TIME = 1200; // 1200ms minimum loading time for better UX
  const loadingStartTime = useRef(null);
  
  const setLoadingWithMinimumTime = (loading) => {
    if (loading) {
      loadingStartTime.current = Date.now();
      setIsLoading(true);
    } else {
      const elapsed = Date.now() - loadingStartTime.current;
      const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsed);
      
      // Always wait for the full minimum time, or the actual operation time if longer
      setTimeout(() => {
        setIsLoading(false);
      }, remainingTime);
    }
  };

  // Background music state
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.15); // Low volume for background
  const audioContextRef = useRef(null);
  const musicNodesRef = useRef([]);

  // Lofi Jazz Background Music
  const playLofiJazz = () => {
    try {
      if (audioContextRef.current) return; // Already playing
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioContextRef.current;
      
      // Lofi jazz chord progression: Am7 - Dm7 - Gm7 - C7
      const chords = [
        [220, 261.63, 311.13, 392], // Am7 (A, C, Eb, G)
        [293.66, 349.23, 415.30, 523.25], // Dm7 (D, F, Ab, C)
        [196, 233.08, 277.18, 349.23], // Gm7 (G, Bb, D, F)
        [261.63, 329.63, 392, 493.88] // C7 (C, E, G, Bb)
      ];
      
      let currentChordIndex = 0;
      
      const playChord = () => {
        const chord = chords[currentChordIndex];
        const chordNodes = [];
        
        // Play each note in the chord
        chord.forEach((freq, index) => {
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          // Lofi sound - use triangle wave for softer tone
          oscillator.type = 'triangle';
          oscillator.frequency.setValueAtTime(freq, ctx.currentTime);
          
          // Add some detuning for lofi character
          const detune = (Math.random() - 0.5) * 10; // ±5 cents
          oscillator.detune.setValueAtTime(detune, ctx.currentTime);
          
          // Soft attack and release
          gainNode.gain.setValueAtTime(0, ctx.currentTime);
          gainNode.gain.linearRampToValueAtTime(musicVolume * 0.3, ctx.currentTime + 0.1);
          gainNode.gain.linearRampToValueAtTime(musicVolume * 0.2, ctx.currentTime + 1.9);
          gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
          
          oscillator.start(ctx.currentTime);
          oscillator.stop(ctx.currentTime + 2);
          
          chordNodes.push({ oscillator, gainNode });
        });
        
        musicNodesRef.current.push(...chordNodes);
        currentChordIndex = (currentChordIndex + 1) % chords.length;
      };
      
      // Start the chord progression (4 beats per chord)
      const playLoop = () => {
        if (!audioContextRef.current) return;
        
        playChord();
        setTimeout(playLoop, 2000); // 2 seconds per chord
      };
      
      playLoop();
      setIsMusicPlaying(true);
      
    } catch (error) {
      console.log('Background music not supported');
    }
  };

  const stopLofiJazz = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    musicNodesRef.current = [];
    setIsMusicPlaying(false);
  };

  // Sound effects utility
  const playSound = (type) => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      const playTone = (frequency, duration, type = 'sine') => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
      };

      switch (type) {
        case 'success':
          // Pleasant ascending chord
          playTone(523.25, 0.1, 'sine'); // C5
          setTimeout(() => playTone(659.25, 0.1, 'sine'), 50); // E5
          setTimeout(() => playTone(783.99, 0.1, 'sine'), 100); // G5
          break;
        case 'click':
          // Soft harmonic click sound
          playTone(660, 0.08, 'sine'); // A5 - more pleasant
          setTimeout(() => playTone(880, 0.06, 'sine'), 20); // A6 - harmonic
          break;
        case 'error':
          // Descending error sound
          playTone(400, 0.2, 'sawtooth');
          setTimeout(() => playTone(300, 0.2, 'sawtooth'), 100);
          break;
        case 'loading':
          // Gentle loading sound
          playTone(440, 0.3, 'sine');
          break;
        case 'notification':
          // Soft notification
          playTone(660, 0.1, 'sine');
          setTimeout(() => playTone(880, 0.1, 'sine'), 80);
          break;
      }
    } catch (error) {
      // Silently fail if audio context is not supported
      console.log('Audio not supported');
    }
  };
  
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

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const validateName = (name) => {
    return name.trim().length >= 2;
  };

  const validateFormData = (formType) => {
    setError('');
    
    if (formType === 'newClient') {
      if (!validateName(firstName)) {
        setError('First name must be at least 2 characters long');
        return false;
      }
      if (!validateName(lastInitial)) {
        setError('Last initial must be at least 1 character long');
        return false;
      }
      if (!validateName(teamName)) {
        setError('Team name must be at least 2 characters long');
        return false;
      }
      if (!validateEmail(email)) {
        setError('Please enter a valid email address');
        return false;
      }
      if (!validatePassword(password)) {
        setError('Password must be at least 6 characters long');
        return false;
      }
      if (!selectedTrainerId) {
        setError('Please select a trainer');
        return false;
      }
    } else if (formType === 'newTrainer') {
      if (!validateName(firstName)) {
        setError('First name must be at least 2 characters long');
        return false;
      }
      if (!validateName(lastInitial)) {
        setError('Last initial must be at least 1 character long');
        return false;
      }
      if (!validateName(teamName)) {
        setError('Team name must be at least 2 characters long');
        return false;
      }
      if (!validateEmail(email)) {
        setError('Please enter a valid email address');
        return false;
      }
      if (!validatePassword(password)) {
        setError('Password must be at least 6 characters long');
        return false;
      }
    } else if (formType === 'login') {
      if (!validateEmail(loginEmail)) {
        setError('Please enter a valid email address');
        return false;
      }
      if (!validatePassword(loginPassword)) {
        setError('Password must be at least 6 characters long');
        return false;
      }
    } else if (formType === 'reset') {
      if (!validateEmail(recoveryEmailAddress)) {
        setError('Please enter a valid email address');
        return false;
      }
    }
    
    return true;
  };

  const clearMessages = () => {
    setMessage('');
    setError('');
  };
  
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
    setIsLoading(true);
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
      setError('Error loading available trainers');
    } finally {
      setIsLoading(false);
    }
  };

  const createUser = async () => {
    clearMessages();
    setLoadingWithMinimumTime(true);
    playSound('loading');
    
    // Validate form data
    const formType = showNewTrainer ? 'newTrainer' : 'newClient';
    if (!validateFormData(formType)) {
      setLoadingWithMinimumTime(false);
      return;
    }
    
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
      playSound('success');
      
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
      console.error('Error creating account:', error);
      let errorMessage = 'Error creating account. ';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage += 'This email is already registered. Please try logging in or use a different email.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage += 'Password is too weak. Please choose a stronger password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage += 'Please enter a valid email address.';
      } else {
        errorMessage += error.message;
      }
      
      setError(errorMessage);
      setMessage('');
    } finally {
      setLoadingWithMinimumTime(false);
    }
  };

  const loginUser = async (email, password, role) => {
    clearMessages();
    setLoadingWithMinimumTime(true);
    playSound('loading');
    
    // Validate form data
    if (!validateFormData('login')) {
      setLoadingWithMinimumTime(false);
      return;
    }
    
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
          playSound('success');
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
          playSound('error');
          await signOut(auth);
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      playSound('error');
      let errorMessage = 'Login failed. ';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage += 'No account found with this email address.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage += 'Incorrect password. Please try again.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage += 'Please enter a valid email address.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage += 'Too many failed attempts. Please try again later.';
      } else {
        errorMessage += error.message;
      }
      
      setError(errorMessage);
      setMessage('');
    } finally {
      setLoggingIn(false);
      setLoadingWithMinimumTime(false);
    }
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
    clearMessages();
    setIsLoading(true);
    
    // Validate form data
    if (!validateFormData('reset')) {
      setIsLoading(false);
      return;
    }
    
    try {
      await sendPasswordResetEmail(auth, recoveryEmailAddress);
      setMessage('Password reset email sent! Check your inbox.');
      setRecoveryEmailAddress('');
      setShowPasswordReset(false);
    } catch (error) {
      console.error('Password reset error:', error);
      let errorMessage = 'Error sending reset email. ';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage += 'No account found with this email address.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage += 'Please enter a valid email address.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage += 'Too many reset attempts. Please try again later.';
      } else {
        errorMessage += error.message;
      }
      
      setError(errorMessage);
      setMessage('');
    } finally {
      setIsLoading(false);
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
    
    clearMessages();
    setLoadingWithMinimumTime(true);
    playSound('loading');
    
    // Validate daily entry
    if (!dailyDate) {
      setError('Please select a date for your entry.');
      playSound('error');
      setLoadingWithMinimumTime(false);
      return;
    }
    
    // Check if entry already exists for this date
    const today = new Date().toISOString().split('T')[0];
    if (dailyDate === today) {
      setError('You can only submit one entry per day. Please select a different date.');
      playSound('error');
      setLoadingWithMinimumTime(false);
      return;
    }
    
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
      playSound('success');
      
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
      console.error('Error saving daily entry:', error);
      setError(`Error saving daily entry: ${error.message}`);
      playSound('error');
      setMessage('');
    } finally {
      setLoadingWithMinimumTime(false);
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
    
    clearMessages();
    setIsLoading(true);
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
      console.error('Error loading progress:', error);
      setError(`Error loading progress: ${error.message}`);
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTeamRankings = async () => {
    clearMessages();
    setIsLoading(true);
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
      console.error('Error loading team rankings:', error);
      setError(`Error loading team rankings: ${error.message}`);
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTrainerClients = async () => {
    if (!user) return;
    
    clearMessages();
    setIsLoading(true);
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
      console.error('Error loading clients:', error);
      setError(`Error loading clients: ${error.message}`);
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTeamProgress = async () => {
    if (!user) return;
    
    clearMessages();
    setIsLoading(true);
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
      console.error('Error loading team progress:', error);
      setError(`Error loading team progress: ${error.message}`);
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  // Navigation handlers
  const handleClientLogin = () => {
    clearMessages();
    setShowClientLogin(true);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(false);
  };

  const handleTrainerLogin = () => {
    clearMessages();
    setShowClientLogin(false);
    setShowTrainerLogin(true);
    setShowNewClient(false);
    setShowNewTrainer(false);
  };

  const handleNewClient = () => {
    clearMessages();
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(true);
    setShowNewTrainer(false);
    fetchAvailableTrainers();
  };

  const handleNewTrainer = () => {
    clearMessages();
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(true);
  };

  const handleBackToWelcome = () => {
    clearMessages();
    setShowClientLogin(false);
    setShowTrainerLogin(false);
    setShowNewClient(false);
    setShowNewTrainer(false);
    setShowPasswordReset(false);
  };

  // Dashboard navigation handlers with radio-style behavior
  const handleDailyTracker = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(false);
    setShowDailyTracker(true);
    setShowClientProgress(false);
    setShowTeamRankings(false);
    setShowTrainerClients(false);
    setShowTeamProgress(false);
  };

  const handleClientProgress = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(false);
    setShowDailyTracker(false);
    setShowClientProgress(true);
    setShowTeamRankings(false);
    setShowTrainerClients(false);
    setShowTeamProgress(false);
    fetchClientProgress();
  };

  const handleTeamRankings = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(false);
    setShowDailyTracker(false);
    setShowClientProgress(false);
    setShowTeamRankings(true);
    setShowTrainerClients(false);
    setShowTeamProgress(false);
    fetchTeamRankings();
  };

  const handleTrainerClients = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(false);
    setShowDailyTracker(false);
    setShowClientProgress(false);
    setShowTeamRankings(false);
    setShowTrainerClients(true);
    setShowTeamProgress(false);
    fetchTrainerClients();
  };

  const handleTeamProgress = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(false);
    setShowDailyTracker(false);
    setShowClientProgress(false);
    setShowTeamRankings(false);
    setShowTrainerClients(false);
    setShowTeamProgress(true);
    fetchTeamProgress();
  };

  const handleBackToDashboard = () => {
    clearMessages();
    playSound('click');
    setShowDashboard(true);
    setShowDailyTracker(false);
    setShowClientProgress(false);
    setShowTeamRankings(false);
    setShowTrainerClients(false);
    setShowTeamProgress(false);
  };

  // Start music when user logs in
  useEffect(() => {
    if (user && !isMusicPlaying) {
      // Small delay to let the login animation finish
      setTimeout(() => {
        playLofiJazz();
      }, 2000);
    }
  }, [user, isMusicPlaying]);

  // Cleanup music when user logs out
  useEffect(() => {
    if (!user && isMusicPlaying) {
      stopLofiJazz();
    }
  }, [user, isMusicPlaying]);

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

  // Detect if we're on desktop (screen width > 1024px)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
  
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#b376f5',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{ 
        backgroundColor: '#6f42c1', 
        color: 'white',
        padding: isDesktop ? '20px 40px' : '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Music Control */}
          {user && (
            <button
              onClick={isMusicPlaying ? stopLofiJazz : playLofiJazz}
              style={{
                background: 'linear-gradient(135deg, #b376f5, #6f42c1)',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                color: 'white',
                fontSize: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s ease',
                marginRight: '20px'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              title={isMusicPlaying ? 'Stop Background Music' : 'Play Background Music'}
            >
              {isMusicPlaying ? '🎵' : '🎶'}
            </button>
          )}
          <h1 style={{ 
            margin: 0,
            fontSize: isDesktop ? '2rem' : 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 'bold'
          }}>
            Just Shred It
          </h1>
          
          {/* Desktop navigation */}
          {isDesktop && user && (
            <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              {userRole === 'client' && (
                <>
                  <button onClick={handleDailyTracker}
                          style={{
                            padding: '10px 20px',
                            backgroundColor: '#8e44ad',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                    📊 Daily Tracker
                  </button>
                  <button onClick={handleClientProgress}
                          style={{
                            padding: '10px 20px',
                            backgroundColor: '#17a2b8',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                    📈 My Progress
                  </button>
                  <button onClick={handleTeamRankings}
                          style={{
                            padding: '10px 20px',
                            backgroundColor: '#ffc107',
                            color: '#2c3e50',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                    🏆 Rankings
                  </button>
                </>
              )}
              
              {userRole === 'trainer' && (
                <>
                  <button onClick={handleTrainerClients}
                          style={{
                            padding: '10px 20px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                    👥 My Clients
                  </button>
                  <button onClick={handleTeamProgress}
                          style={{
                            padding: '10px 20px',
                            backgroundColor: '#f7dc6f',
                            color: '#2c3e50',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                    📊 Team Progress
                  </button>
                </>
              )}
              
              <button onClick={logoutUser}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}>
                🚪 Logout
              </button>
            </nav>
          )}
      </div>
      </header>
      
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
      {!user && (showClientLogin || showTrainerLogin || showNewClient || showNewTrainer || showPasswordReset) && (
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
          isLoading={isLoading}
          message={message}
          error={error}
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
      {/* Main content area */}
      <main style={{
        flex: 1,
        display: 'flex',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
        padding: isDesktop ? '20px' : '10px'
      }}>
        {/* Desktop sidebar */}
        {isDesktop && user && (
          <aside style={{
            width: '250px',
            backgroundColor: '#8e44ad',
            borderRadius: '12px',
            padding: '20px',
            marginRight: '20px',
            height: 'fit-content',
            position: 'sticky',
            top: '100px'
          }}>
            <h3 style={{ 
              color: 'white', 
              marginBottom: '20px', 
              fontSize: '18px',
              textAlign: 'center'
            }}>
              {userRole === 'client' ? 'Client Menu' : 'Trainer Menu'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {userRole === 'client' && (
                <>
                  <button onClick={handleDailyTracker}
                          style={{
                            padding: '12px 16px',
                            backgroundColor: showDailyTracker ? '#6f42c1' : 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            textAlign: 'left',
                            transition: 'all 0.2s'
                          }}>
                    📊 Daily Tracker
                  </button>
                  <button onClick={handleClientProgress}
                          style={{
                            padding: '12px 16px',
                            backgroundColor: showClientProgress ? '#6f42c1' : 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            textAlign: 'left',
                            transition: 'all 0.2s'
                          }}>
                    📈 My Progress
                  </button>
                  <button onClick={handleTeamRankings}
                          style={{
                            padding: '12px 16px',
                            backgroundColor: showTeamRankings ? '#6f42c1' : 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            textAlign: 'left',
                            transition: 'all 0.2s'
                          }}>
                    🏆 Rankings
                  </button>
                </>
              )}
              
              {userRole === 'trainer' && (
                <>
                  <button onClick={handleTrainerClients}
                          style={{
                            padding: '12px 16px',
                            backgroundColor: showTrainerClients ? '#6f42c1' : 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            textAlign: 'left',
                            transition: 'all 0.2s'
                          }}>
                    👥 My Clients
                  </button>
                  <button onClick={handleTeamProgress}
                          style={{
                            padding: '12px 16px',
                            backgroundColor: showTeamProgress ? '#6f42c1' : 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            textAlign: 'left',
                            transition: 'all 0.2s'
                          }}>
                    📊 Team Progress
        </button>
                </>
              )}
            </div>
          </aside>
        )}
        
        {/* Main content */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Show dashboard when logged in (mobile only) */}
          {user && showDashboard && !isDesktop && (
            <Dashboard
              user={user}
              userRole={userRole}
              onDailyTracker={handleDailyTracker}
              onClientProgress={handleClientProgress}
              onTeamRankings={handleTeamRankings}
              onTrainerClients={handleTrainerClients}
              onTeamProgress={handleTeamProgress}
              onLogout={logoutUser}
            />
          )}
          
          {/* Desktop welcome message */}
          {user && isDesktop && (
            <div style={{
              backgroundColor: '#f8f4ff',
              borderRadius: '12px',
              padding: '30px',
              marginBottom: '20px',
              textAlign: 'center',
              border: '2px solid #6f42c1'
            }}>
              <h2 style={{ 
                color: '#6f42c1', 
                marginBottom: '10px',
                fontSize: '24px'
              }}>
                Welcome back, {user.email}!
              </h2>
              <p style={{ 
                color: '#666',
                fontSize: '16px',
                margin: 0
              }}>
                You're logged in as a <strong>{userRole}</strong>. Use the navigation above or sidebar to get started.
              </p>
            </div>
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
          isLoading={isLoading}
          message={message}
          error={error}
          onSubmit={() => { if (validateDailyEntry()) submitDailyEntry(); }}
          onBack={handleBackToDashboard}
        />
      )}

      {/* Show client progress when logged in as client and showClientProgress is true */}
      {user && userRole === 'client' && showClientProgress && (
        <ClientProgress
          clientEntries={clientEntries}
          onBack={handleBackToDashboard}
        />
      )}

      {/* Show team rankings when logged in as client and showTeamRankings is true */}
      {user && userRole === 'client' && showTeamRankings && (
        <TeamRankings
          teamData={teamData}
          onBack={handleBackToDashboard}
        />
      )}

      {/* Show trainer clients when logged in as trainer and showTrainerClients is true */}
      {user && userRole === 'trainer' && showTrainerClients && (
        <TrainerClients
          trainerClients={trainerClients}
          onBack={handleBackToDashboard}
        />
      )}

      {/* Show team progress when logged in as trainer and showTeamProgress is true */}
      {user && userRole === 'trainer' && showTeamProgress && (
        <TeamProgress
          teamData={teamData}
          onBack={handleBackToDashboard}
        />
      )}

      {/* Message Display */}
      {message && (
        <p style={{ margin: '10px', padding: '10px', backgroundColor: message.includes('Error') ? '#ffebee' : '#e8f5e8', borderRadius: '4px', textAlign: 'center',
                    color: message.includes('Error') ? '#721c24' : '#155724', fontWeight: 'bold' }}>
          {message}
        </p>
      )}

        </div>
      </main>

      {/* Global Message and Error Display */}
      {(message || error) && (
        <div style={{ 
          position: 'fixed', 
          top: '20px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          zIndex: 1000,
          maxWidth: '500px',
          width: '90%'
        }}>
          {message && (
            <div style={{ 
              backgroundColor: '#d4edda', 
              color: '#155724', 
              padding: '15px', 
              borderRadius: '8px', 
              border: '1px solid #c3e6cb',
              marginBottom: '10px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <strong>✅ {message}</strong>
            </div>
          )}
          {error && (
            <div style={{ 
              backgroundColor: '#f8d7da', 
              color: '#721c24', 
              padding: '15px', 
              borderRadius: '8px', 
              border: '1px solid #f5c6cb',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <strong>❌ {error}</strong>
            </div>
          )}
        </div>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'linear-gradient(135deg, rgba(179, 118, 245, 0.9), rgba(142, 68, 173, 0.9))', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          zIndex: 2000,
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ 
            background: 'white', 
            padding: '40px', 
            borderRadius: '20px', 
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            border: '1px solid rgba(255,255,255,0.2)',
            minWidth: '280px'
          }}>
            {/* Modern Pulse Animation */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #6f42c1, #b376f5)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulse 1.5s ease-in-out infinite',
                boxShadow: '0 8px 16px rgba(111, 66, 193, 0.3)'
              }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  background: 'white',
                  borderRadius: '50%',
                  animation: 'bounce 1s ease-in-out infinite'
                }}></div>
              </div>
            </div>
            
            <h3 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '1.2rem', 
              color: '#2d3748',
              fontWeight: '600'
            }}>
              Just Shred It
            </h3>
            <p style={{ 
              margin: 0, 
              fontSize: '1rem', 
              color: '#718096',
              fontWeight: '400'
            }}>
              Loading your data...
            </p>
            
            {/* Progress Dots */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '16px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#6f42c1',
                borderRadius: '50%',
                animation: 'wave 1.4s ease-in-out infinite'
              }}></div>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#6f42c1',
                borderRadius: '50%',
                animation: 'wave 1.4s ease-in-out infinite 0.2s'
              }}></div>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#6f42c1',
                borderRadius: '50%',
                animation: 'wave 1.4s ease-in-out infinite 0.4s'
              }}></div>
            </div>
          </div>
        </div>
      )}
      </div>
  );
}

export default App;