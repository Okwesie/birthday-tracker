import React, { useState, useEffect } from 'react';
import { Calendar, Gift, Clock, Sparkles, Users, Lock, Upload, FileText, LogOut, Save } from 'lucide-react';

const BirthdayTracker = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showConfetti, setShowConfetti] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [birthdayText, setBirthdayText] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  // Default birthday data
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

  // Load birthdays from localStorage or use default
  const [birthdays, setBirthdays] = useState(() => {
    const stored = localStorage.getItem('loveinc_birthdays');
    return stored ? JSON.parse(stored) : defaultBirthdays;
  });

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
        // Match patterns like "Tracy- 14th January" or "Tracy - 14"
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

  // Save birthdays to localStorage
  const saveBirthdays = () => {
    if (!birthdayText.trim()) {
      setSaveMessage('Please enter or upload birthday data');
      return;
    }
    
    const parsed = parseBirthdayText(birthdayText);
    
    if (parsed.length === 0) {
      setSaveMessage('No valid birthdays found. Please check the format.');
      return;
    }
    
    setBirthdays(parsed);
    localStorage.setItem('loveinc_birthdays', JSON.stringify(parsed));
    setSaveMessage(`Successfully saved ${parsed.length} birthdays!`);
    
    setTimeout(() => {
      setSaveMessage('');
      setShowAdminPanel(false);
    }, 2000);
  };

  // Handle admin login
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin2411') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Incorrect password');
      setPassword('');
    }
  };

  // Handle admin logout
  const handleLogout = () => {
    setIsAdmin(false);
    setShowAdminPanel(false);
  };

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

  // Get next birthday - handle multiple people on same date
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

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  // Get site name from environment variable
  const siteName = import.meta.env.VITE_SITE_NAME || 'Love Inc Birthdays';

  // Admin Login Modal
  const AdminLogin = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700">
        <div className="text-center mb-6">
          <Lock className="w-12 h-12 mx-auto mb-3 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Admin Login</h2>
        </div>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:outline-none mb-4"
            autoFocus
          />
          {loginError && (
            <p className="text-red-400 text-sm mb-4">{loginError}</p>
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setShowAdminLogin(false);
                setPassword('');
                setLoginError('');
              }}
              className="flex-1 px-4 py-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // Admin Panel
  const AdminPanel = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-4xl w-full border border-gray-700 my-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Admin Panel</h2>
          <button
            onClick={() => setShowAdminPanel(false)}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* File Upload */}
          <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
            <div className="flex items-center gap-3 mb-4">
              <Upload className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-semibold text-white">Upload Birthday List</h3>
            </div>
            <input
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer"
            />
            <p className="text-gray-400 text-sm mt-2">Upload a .txt file with birthday data</p>
          </div>

          {/* Text Input */}
          <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-white">Or Paste Birthday List</h3>
            </div>
            <textarea
              value={birthdayText}
              onChange={(e) => setBirthdayText(e.target.value)}
              placeholder="Paste your birthday list here...
Example format:
January
Tracy- 14th January
Aseda - 19th January"
              className="w-full h-64 px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-purple-500 focus:outline-none font-mono text-sm"
            />
            <p className="text-gray-400 text-sm mt-2">Format: Month name as header, then "Name - Day" on each line</p>
          </div>

          {/* Save Message */}
          {saveMessage && (
            <div className={`p-4 rounded-lg ${saveMessage.includes('Success') ? 'bg-green-600/20 border border-green-500 text-green-300' : 'bg-red-600/20 border border-red-500 text-red-300'}`}>
              {saveMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={saveBirthdays}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors font-semibold"
            >
              <Save className="w-5 h-5" />
              Save Birthdays
            </button>
            <button
              onClick={() => setShowAdminPanel(false)}
              className="px-6 py-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-4 md:p-8">
      <Confetti />
      
      {/* Admin Login Modal */}
      {showAdminLogin && <AdminLogin />}
      
      {/* Admin Panel */}
      {showAdminPanel && <AdminPanel />}
      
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
                onClick={() => setShowAdminPanel(true)}
                className="px-3 py-1 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 transition-colors border border-blue-500/30 text-xs font-semibold"
              >
                Manage Birthdays
              </button>
              <button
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