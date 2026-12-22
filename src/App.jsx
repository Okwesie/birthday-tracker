import React, { useState, useEffect } from 'react';
import { Calendar, Gift, Clock, Sparkles, Users, Lock, Upload, FileText, LogOut, Save, Trash2, UserPlus, AlertCircle, AlertTriangle, X } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, onValue } from 'firebase/database';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmXrOCrx3xIjyIuWrNxs0rGtqkxfuI2qo",
  authDomain: "loveinc-birthdays.firebaseapp.com",
  databaseURL: "https://loveinc-birthdays-default-rtdb.firebaseio.com",
  projectId: "loveinc-birthdays",
  storageBucket: "loveinc-birthdays.firebasestorage.app",
  messagingSenderId: "805582738275",
  appId: "1:805582738275:web:2559cf23254be4f8a1f956"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fullMonthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Admin Login Component - OUTSIDE main component
const AdminLogin = ({ email, setEmail, password, setPassword, loginError, onLogin, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700 shadow-2xl animate-scale-in">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-blue-400/10">
              <Lock className="w-10 h-10 text-blue-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white">Admin Login</h2>
          <p className="text-gray-400 text-sm mt-2">Sign in with your admin account to manage birthdays</p>
        </div>
        <form onSubmit={onLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email"
            autoComplete="username"
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none mb-4 transition-colors"
            autoFocus
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none mb-4 transition-colors"
          />
          {loginError && (
            <div className="mb-4 p-3 rounded-lg bg-red-600/20 border border-red-500/30">
              <p className="text-red-400 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {loginError}
              </p>
            </div>
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-semibold"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Admin Panel Component - OUTSIDE main component
const AdminPanel = ({ 
  birthdays, 
  birthdayText, 
  setBirthdayText,
  singleName,
  setSingleName,
  singleMonth,
  setSingleMonth,
  singleDay,
  setSingleDay,
  showSingleForm,
  setShowSingleForm,
  saveMessage,
  onClose,
  onFileUpload,
  onSaveBulk,
  onAddSingle,
  onDelete
}) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-6xl w-full border border-gray-700 my-8 shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-400/10">
              <Lock className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold text-white">Admin Panel</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-gray-700"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Add Birthdays */}
          <div className="space-y-6">
            {/* Single Birthday Form */}
            <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <UserPlus className="w-6 h-6 text-green-400" />
                  <h3 className="text-xl font-semibold text-white">Add Single Birthday</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSingleForm(!showSingleForm)}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  {showSingleForm ? 'Hide' : 'Show'}
                </button>
              </div>
              
              {showSingleForm && (
                <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="text"
                    value={singleName}
                    onChange={(e) => setSingleName(e.target.value)}
                    placeholder="Name"
                    autoComplete="off"
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-green-500 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={singleMonth}
                      onChange={(e) => setSingleMonth(e.target.value)}
                      className="px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-green-500 focus:outline-none"
                    >
                      <option value="">Month</option>
                      {fullMonthNames.map((month, idx) => (
                        <option key={idx} value={idx + 1}>{month}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      value={singleDay}
                      onChange={(e) => setSingleDay(e.target.value)}
                      placeholder="Day"
                      min="1"
                      max="31"
                      autoComplete="off"
                      className="px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={onAddSingle}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors font-semibold"
                  >
                    <Save className="w-4 h-4" />
                    Add Birthday
                  </button>
                </div>
              )}
            </div>

            {/* Bulk Upload */}
            <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
              <div className="flex items-center gap-3 mb-4">
                <Upload className="w-6 h-6 text-blue-400" />
                <h3 className="text-xl font-semibold text-white">Upload Birthday List (.txt)</h3>
              </div>
              <input
                type="file"
                accept=".txt"
                onChange={onFileUpload}
                className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer"
              />
            </div>

            {/* Bulk Text Input */}
            <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold text-white">Paste Birthday List</h3>
              </div>
              <textarea
                value={birthdayText}
                onChange={(e) => setBirthdayText(e.target.value)}
                placeholder="Paste your birthday list here...
Example format:
January
Tracy- 14th January
Aseda - 19th January
Akua and Kofi - 21st"
                autoComplete="off"
                spellCheck="false"
                className="w-full h-48 px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-purple-500 focus:outline-none font-mono text-sm resize-none"
              />
              <button
                type="button"
                onClick={onSaveBulk}
                className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-semibold"
              >
                <Save className="w-4 h-4" />
                Save Bulk Birthdays
              </button>
            </div>
          </div>

          {/* Right Column - Current Birthdays List */}
          <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-semibold text-white">All Birthdays ({birthdays.length})</h3>
            </div>
            <div className="max-h-[600px] overflow-y-auto space-y-2">
              {birthdays
                .sort((a, b) => {
                  if (a.month !== b.month) return a.month - b.month;
                  return a.day - b.day;
                })
                .map((birthday, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
                    <div>
                      <div className="text-white font-medium">{birthday.name}</div>
                      <div className="text-gray-400 text-sm">
                        {monthNames[birthday.month - 1]} {birthday.day}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDelete(idx)}
                      className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 transition-colors text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Save Message */}
        {saveMessage && (
          <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${saveMessage.includes('✅') ? 'bg-green-600/20 border border-green-500/30 text-green-300' : saveMessage.includes('⚠️') ? 'bg-yellow-600/20 border border-yellow-500/30 text-yellow-300' : 'bg-red-600/20 border border-red-500/30 text-red-300'}`}>
            {(saveMessage.includes('✅') || saveMessage.includes('⚠️') || saveMessage.includes('❌')) && (
              <AlertCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${saveMessage.includes('✅') ? 'text-green-400' : saveMessage.includes('⚠️') ? 'text-yellow-400' : 'text-red-400'}`} />
            )}
            <p className="flex-1">{saveMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Confirmation Dialog Component - OUTSIDE main component
const ConfirmationDialog = ({ 
  isOpen, 
  title, 
  message, 
  confirmText = "Confirm", 
  cancelText = "Cancel",
  onConfirm, 
  onCancel,
  type = "warning" // "warning", "danger", "info"
}) => {
  if (!isOpen) return null;

  const iconConfig = {
    warning: { color: "text-amber-400", bg: "bg-amber-400/10", Icon: AlertCircle },
    danger: { color: "text-red-400", bg: "bg-red-400/10", Icon: AlertTriangle },
    info: { color: "text-blue-400", bg: "bg-blue-400/10", Icon: AlertCircle }
  };

  const buttonConfig = {
    warning: "bg-amber-600 hover:bg-amber-700",
    danger: "bg-red-600 hover:bg-red-700",
    info: "bg-blue-600 hover:bg-blue-700"
  };

  const config = iconConfig[type];
  const Icon = config.Icon;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 animate-fade-in">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700 shadow-2xl animate-scale-in">
        <div className="flex items-start gap-4 mb-6">
          <div className={`flex-shrink-0 p-3 rounded-full ${config.color} ${config.bg}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-300 leading-relaxed">{message}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="flex-shrink-0 text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-gray-700"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-colors font-semibold"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 px-6 py-3 rounded-lg ${buttonConfig[type]} text-white transition-colors font-semibold`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

const BirthdayTracker = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showConfetti, setShowConfetti] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [birthdayText, setBirthdayText] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [birthdays, setBirthdays] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Single birthday entry form
  const [singleName, setSingleName] = useState('');
  const [singleMonth, setSingleMonth] = useState('');
  const [singleDay, setSingleDay] = useState('');
  const [showSingleForm, setShowSingleForm] = useState(false);
  
  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'warning',
    onConfirm: null
  });

  // Keep admin state in step with the Firebase sign-in
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user);
    });
    return () => unsubscribeAuth();
  }, []);

  // Load birthdays from Firebase on mount
  useEffect(() => {
    const birthdaysRef = ref(database, 'birthdays');
    
    // Listen for real-time updates
    const unsubscribe = onValue(birthdaysRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setBirthdays(data);
      } else {
        // Initialize with default data if empty
  const defaultBirthdays = [
    { name: "Tracy", month: 1, day: 14 },
    { name: "Aseda", month: 1, day: 19 },
    { name: "Akua", month: 1, day: 21 },
    { name: "Kofi", month: 1, day: 21 },
    { name: "Marge", month: 2, day: 22 },
    { name: "Leslie", month: 2, day: 19 },
    { name: "Caleb", month: 3, day: 29 },
    { name: "Lois", month: 5, day: 1 },
    { name: "Addobea", month: 5, day: 1 },
    { name: "Shemuel", month: 5, day: 26 },
    { name: "Nana Amoako", month: 6, day: 9 },
    { name: "Barnieh", month: 6, day: 15 },
    { name: "Engmann", month: 6, day: 15 },
    { name: "Gideon Tetteh", month: 7, day: 5 },
    { name: "Jessie Agbozo", month: 8, day: 1 },
    { name: "Keli Kemeh", month: 8, day: 2 },
    { name: "Frances", month: 8, day: 12 },
    { name: "Kirstyn", month: 8, day: 14 },
    { name: "Adepa", month: 8, day: 16 },
    { name: "Golda", month: 8, day: 16 },
    { name: "Maame Dankwa", month: 8, day: 20 },
    { name: "Daniel", month: 9, day: 7 },
    { name: "DD", month: 9, day: 7 },
    { name: "Julius", month: 9, day: 21 },
    { name: "Gerald", month: 9, day: 22 },
    { name: "Nifa", month: 10, day: 11 },
    { name: "Nuna Choir", month: 10, day: 19 },
    { name: "Maame Ama", month: 10, day: 25 },
    { name: "Kimberly", month: 10, day: 27 },
    { name: "Ethan", month: 10, day: 30 },
    { name: "Maame Sarpomaa", month: 11, day: 12 },
    { name: "Carol Aseye", month: 11, day: 14 },
    { name: "Phebe", month: 11, day: 24 },
    { name: "Davis", month: 12, day: 1 },
    { name: "Ella Annan", month: 12, day: 6 },
    { name: "Nana", month: 12, day: 8 },
    { name: "Nhyira", month: 12, day: 17 },
    { name: "Hannah", month: 12, day: 17 },
    { name: "Kirk", month: 12, day: 20 },
    { name: "Asantewaa", month: 12, day: 25 },
    { name: "Dede", month: 12, day: 29 },
  ];
        // Only the signed-in admin may write; visitors' attempts are refused by the rules
        set(birthdaysRef, defaultBirthdays).catch(() => {});
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Parse birthday text into structured data
  const parseBirthdayText = (text) => {
    const lines = text.split('\n');
    const parsed = [];
    const monthMap = {
      'january': 1, 'february': 2, 'march': 3, 'april': 4,
      'may': 5, 'june': 6, 'july': 7, 'august': 8,
      'september': 9, 'october': 10, 'november': 11, 'december': 12
    };
    
    let currentMonth = null;
    
    for (let line of lines) {
      line = line.trim();
      if (!line) continue;
      
      // Check if line is a month header
      const monthCheck = line.toLowerCase().replace(/[^a-z]/g, '');
      if (monthMap[monthCheck]) {
        currentMonth = monthMap[monthCheck];
        continue;
      }
      
      // Parse name and date
      if (currentMonth) {
        const match = line.match(/^([^-]+)-\s*(\d+)/);
        if (match) {
          const names = match[1].trim();
          const day = parseInt(match[2]);
          
          // Handle multiple names separated by "and"
          if (names.includes(' and ')) {
            const nameList = names.split(' and ').map(n => n.trim());
            nameList.forEach(name => {
              if (name && day >= 1 && day <= 31) {
                parsed.push({ name, month: currentMonth, day });
              }
            });
          } else {
            if (names && day >= 1 && day <= 31) {
              parsed.push({ name: names, month: currentMonth, day });
            }
          }
        }
      }
    }
    
    return parsed;
  };

  // Remove duplicates based on name, month, and day
  const removeDuplicates = (birthdayArray) => {
    const seen = new Set();
    return birthdayArray.filter(b => {
      const key = `${b.name.toLowerCase().trim()}-${b.month}-${b.day}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        setBirthdayText(text);
      };
      reader.readAsText(file);
    }
  };

  // Save bulk birthdays to Firebase
  const saveBulkBirthdays = async () => {
    if (!birthdayText.trim()) {
      setSaveMessage('Please enter or upload birthday data');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }
    
    try {
    const parsed = parseBirthdayText(birthdayText);
    
    if (parsed.length === 0) {
      setSaveMessage('No valid birthdays found. Please check the format.');
        setTimeout(() => setSaveMessage(''), 3000);
      return;
    }
    
      // Merge with existing birthdays and remove duplicates
      const merged = [...birthdays, ...parsed];
      const unique = removeDuplicates(merged);
      
      // Save to Firebase
      const birthdaysRef = ref(database, 'birthdays');
      await set(birthdaysRef, unique);
      
      setSaveMessage(`✅ Successfully saved ${parsed.length} birthdays! (${unique.length} total after removing duplicates)`);
      setBirthdayText('');
    
    setTimeout(() => {
      setSaveMessage('');
      }, 3000);
    } catch (error) {
      setSaveMessage(`❌ Error saving birthdays: ${error.message}`);
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  // Add single birthday
  const addSingleBirthday = async () => {
    if (!singleName.trim() || !singleMonth || !singleDay) {
      setSaveMessage('Please fill in all fields');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }

    const day = parseInt(singleDay);
    const month = parseInt(singleMonth);

    if (day < 1 || day > 31) {
      setSaveMessage('Invalid day. Please enter a day between 1 and 31.');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }

    try {
      const newBirthday = { name: singleName.trim(), month, day };
      
      // Check for duplicate
      const isDuplicate = birthdays.some(
        b => b.name.toLowerCase() === newBirthday.name.toLowerCase() && 
             b.month === newBirthday.month && 
             b.day === newBirthday.day
      );

      if (isDuplicate) {
        setSaveMessage('⚠️ This birthday already exists!');
        setTimeout(() => setSaveMessage(''), 3000);
        return;
      }

      const updated = [...birthdays, newBirthday];
      
      // Save to Firebase
      const birthdaysRef = ref(database, 'birthdays');
      await set(birthdaysRef, updated);
      
      setSaveMessage('✅ Birthday added successfully!');
      setSingleName('');
      setSingleMonth('');
      setSingleDay('');
      setShowSingleForm(false);
      
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      setSaveMessage(`❌ Error adding birthday: ${error.message}`);
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  // Delete a birthday
  const deleteBirthday = async (index) => {
    const birthday = birthdays[index];
    
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Birthday',
      message: `Are you sure you want to delete ${birthday.name}'s birthday (${monthNames[birthday.month - 1]} ${birthday.day})? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'danger',
      onConfirm: async () => {
        try {
          const updated = birthdays.filter((_, i) => i !== index);
          const birthdaysRef = ref(database, 'birthdays');
          await set(birthdaysRef, updated);
          setSaveMessage('✅ Birthday deleted successfully!');
          setTimeout(() => setSaveMessage(''), 3000);
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        } catch (error) {
          setSaveMessage(`❌ Error deleting birthday: ${error.message}`);
          setTimeout(() => setSaveMessage(''), 3000);
          setConfirmDialog({ ...confirmDialog, isOpen: false });
        }
      }
    });
  };

  const handleCancelConfirm = () => {
    setConfirmDialog({ ...confirmDialog, isOpen: false, onConfirm: null });
  };

  // Handle admin login (Firebase Authentication)
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setShowAdminLogin(false);
      setLoginError('');
      setEmail('');
      setPassword('');
    } catch (error) {
      setLoginError('Incorrect email or password');
      setPassword('');
    }
  };

  // Handle admin logout
  const handleLogout = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setShowAdminPanel(false);
    setShowSingleForm(false);
  };

  const handleCancelLogin = () => {
    setShowAdminLogin(false);
    setEmail('');
    setPassword('');
    setLoginError('');
  };

  const handleCloseAdminPanel = () => {
    setShowAdminPanel(false);
    setShowSingleForm(false);
  };

  // Clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getDaysUntilBirthday = (birthday) => {
    const today = new Date(currentTime);
    const currentYear = today.getFullYear();
    
    let nextBirthday = new Date(currentYear, birthday.month - 1, birthday.day);
    
    if (nextBirthday < today) {
      nextBirthday = new Date(currentYear + 1, birthday.month - 1, birthday.day);
    }
    
    const diffTime = nextBirthday - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  const isTodayBirthday = (birthday) => {
    const today = currentTime;
    return birthday.month === today.getMonth() + 1 && birthday.day === today.getDate();
  };

  const todaysBirthdays = birthdays.filter(isTodayBirthday);
  
  const upcomingBirthdays = birthdays
    .map(b => ({ ...b, daysUntil: getDaysUntilBirthday(b) }))
    .filter(b => b.daysUntil > 0 && b.daysUntil <= 30)
    .sort((a, b) => a.daysUntil - b.daysUntil);

  const nextBirthdayDate = birthdays
    .map(b => ({ ...b, daysUntil: getDaysUntilBirthday(b) }))
    .filter(b => b.daysUntil > 0)
    .sort((a, b) => a.daysUntil - b.daysUntil)[0];
  
  const nextBirthdays = nextBirthdayDate 
    ? birthdays
        .map(b => ({ ...b, daysUntil: getDaysUntilBirthday(b) }))
        .filter(b => b.daysUntil === nextBirthdayDate.daysUntil)
    : [];

  useEffect(() => {
    if (todaysBirthdays.length > 0) {
      setShowConfetti(true);
    }
  }, [todaysBirthdays.length]);

  // Get site name from environment variable
  const siteName = import.meta.env.VITE_SITE_NAME || 'Love Inc Birthdays';

  const Confetti = () => {
    if (!showConfetti) return null;
    
    return (
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-fall"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 20}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#FF8B94', '#C7CEEA'][Math.floor(Math.random() * 6)],
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading birthdays...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-4 md:p-8">
      <Confetti />
      
      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmText={confirmDialog.confirmText}
        cancelText={confirmDialog.cancelText}
        type={confirmDialog.type}
        onConfirm={confirmDialog.onConfirm || (() => {})}
        onCancel={handleCancelConfirm}
      />
      
      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLogin
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          loginError={loginError}
          onLogin={handleLogin}
          onCancel={handleCancelLogin}
        />
      )}
      
      {/* Admin Panel */}
      {showAdminPanel && (
        <AdminPanel
          birthdays={birthdays}
          birthdayText={birthdayText}
          setBirthdayText={setBirthdayText}
          singleName={singleName}
          setSingleName={setSingleName}
          singleMonth={singleMonth}
          setSingleMonth={setSingleMonth}
          singleDay={singleDay}
          setSingleDay={setSingleDay}
          showSingleForm={showSingleForm}
          setShowSingleForm={setShowSingleForm}
          saveMessage={saveMessage}
          onClose={handleCloseAdminPanel}
          onFileUpload={handleFileUpload}
          onSaveBulk={saveBulkBirthdays}
          onAddSingle={addSingleBirthday}
          onDelete={deleteBirthday}
        />
      )}
      
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(255, 215, 0, 0.8);
          }
        }
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-300" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              {siteName}
            </h1>
            <Sparkles className="w-10 h-10 text-yellow-300" />
          </div>
          <p className="text-xl text-blue-200">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          <p className="text-lg text-blue-300 mt-1">
            {currentTime.toLocaleTimeString('en-US')}
          </p>
        </div>

        {/* Today's Birthdays - Hero Section */}
        {todaysBirthdays.length > 0 ? (
          <div className="mb-12 pulse-glow rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-8 md:p-12">
              <div className="text-center">
                <Gift className="w-20 h-20 mx-auto mb-6 animate-bounce" />
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  🎉 Happy Birthday! 🎉
                </h2>
                <div className="space-y-4">
                  {todaysBirthdays.length === 1 ? (
                    <div className="text-3xl md:text-4xl font-bold animate-pulse">
                      {todaysBirthdays[0].name}
                    </div>
                  ) : (
                    <div className="text-3xl md:text-4xl font-bold animate-pulse">
                      {todaysBirthdays.map((person, idx) => (
                        <span key={idx}>
                          {person.name}
                          {idx < todaysBirthdays.length - 2 && ', '}
                          {idx === todaysBirthdays.length - 2 && ' & '}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-2xl mt-6 opacity-90">
                  Wishing you {todaysBirthdays.length > 1 ? 'all ' : ''}an amazing day filled with joy! 🎂
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-12 rounded-3xl overflow-hidden bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30">
            <div className="p-8 text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-blue-300" />
              <h2 className="text-2xl font-semibold text-blue-200">
                No birthdays today
              </h2>
              <p className="text-blue-300 mt-2">
                But we have celebrations coming up soon!
              </p>
            </div>
          </div>
        )}

        {/* Next Birthday Countdown */}
        {nextBirthdays.length > 0 && (
          <div className="mb-8 rounded-2xl overflow-hidden bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/30">
            <div className="p-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-amber-400" />
                  <div>
                    <h3 className="text-xl font-bold text-amber-100">Next Birthday</h3>
                    <div className="text-amber-200 text-lg">
                      {nextBirthdays.map((person, idx) => (
                        <span key={idx}>
                          {person.name}
                          {idx < nextBirthdays.length - 2 && ', '}
                          {idx === nextBirthdays.length - 2 && ' & '}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-amber-300">
                    {nextBirthdays[0].daysUntil}
                  </div>
                  <div className="text-amber-200">
                    {nextBirthdays[0].daysUntil === 1 ? 'day' : 'days'} to go
                  </div>
                  <div className="text-sm text-amber-300 mt-1">
                    {monthNames[nextBirthdays[0].month - 1]} {nextBirthdays[0].day}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Birthdays */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-purple-300" />
            <h2 className="text-3xl font-bold">Upcoming Birthdays (Next 30 Days)</h2>
          </div>
          
          {upcomingBirthdays.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingBirthdays.map((person, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl p-5 border border-purple-400/30 hover:border-purple-400/60 transition-all hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-purple-100">
                        {person.name}
                      </h3>
                      <p className="text-purple-300 text-sm mt-1">
                        {monthNames[person.month - 1]} {person.day}
                      </p>
                    </div>
                    <Gift className="w-6 h-6 text-purple-300" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-purple-900/40 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-full rounded-full transition-all"
                        style={{ width: `${Math.max(5, 100 - (person.daysUntil / 30) * 100)}%` }}
                      />
                    </div>
                    <span className="text-purple-200 font-semibold text-sm whitespace-nowrap">
                      {person.daysUntil}d
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-purple-500/10 rounded-xl border border-purple-400/20">
              <p className="text-purple-300 text-lg">
                No upcoming birthdays in the next 30 days
              </p>
            </div>
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-12 text-center bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl p-6 border border-indigo-400/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-indigo-300">
                {birthdays.length}
              </div>
              <div className="text-indigo-200 mt-1">Total Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-300">
                {todaysBirthdays.length}
              </div>
              <div className="text-purple-200 mt-1">Birthday{todaysBirthdays.length !== 1 ? 's' : ''} Today</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-300">
                {upcomingBirthdays.length}
              </div>
              <div className="text-pink-200 mt-1">Coming Up Soon</div>
            </div>
          </div>
        </div>

        {/* Credit Footer */}
        <div className="mt-8 text-center">
          <p className="text-blue-300/60 text-sm">
            Built with ❤️ by{' '}
            {!isAdmin ? (
              <button
                type="button"
                onClick={() => setShowAdminLogin(true)}
                className="font-semibold text-blue-200 hover:text-blue-100 transition-colors inline-flex items-center gap-1 group"
              >
                <span>sentinel360</span>
                <Lock className="w-3 h-3 opacity-30 group-hover:opacity-50 transition-opacity" />
              </button>
            ) : (
              <span className="font-semibold text-blue-200">sentinel360</span>
            )}
          </p>
          
          {/* Admin Controls when logged in */}
          {isAdmin && (
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setShowAdminPanel(true)}
                className="px-3 py-1 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 transition-colors border border-blue-500/30 text-xs font-semibold"
              >
                Manage Birthdays
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1 rounded-lg bg-red-600/30 hover:bg-red-600/50 transition-colors border border-red-500/30 text-xs"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BirthdayTracker;
