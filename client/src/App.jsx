import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import LearningMap from './components/LearningMap.jsx';
import LessonDetail from './components/LessonDetail.jsx';
import ParentPanel from './components/ParentPanel.jsx';
import { curriculum } from './data/curriculum.js';
import { loadState, saveState } from './utils/storage.js';
import { playSwitchSound } from './utils/sound.js';
import Header from './components/Header.jsx';

function AppContent() {
  const [darkMode, setDarkMode] = useState(loadState('darkMode', true));
  const [profile, setProfile] = useState(loadState('profile', {
    name: 'StarCoder',
    avatar: '🌟',
    xp: 120,
    coins: 45,
    level: 2,
    streak: 4,
    badges: ['Explorer', 'First Print'],
    completedLessons: []
  }));
  const [progress, setProgress] = useState(loadState('progress', {
    unlockedWorlds: [1],
    completedChallenges: [],
    totalXP: 120,
    timeMinutes: 18
  }));
  const navigate = useNavigate();

  useEffect(() => {
    saveState('darkMode', darkMode);
    saveState('profile', profile);
    saveState('progress', progress);
  }, [darkMode, profile, progress]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          setProfile((prev) => ({ ...prev, ...data }));
        }
      } catch (error) {
        console.warn('Offline or server unavailable', error);
      }
    };
    fetchProfile();
  }, []);

  const toggleTheme = () => {
    setDarkMode((value) => {
      playSwitchSound();
      return !value;
    });
  };

  const onCompleteChallenge = (reward) => {
    setProfile((prev) => ({
      ...prev,
      xp: prev.xp + reward.xp,
      coins: prev.coins + reward.coins,
      badges: Array.from(new Set([...prev.badges, ...(reward.badges || [])]))
    }));
    setProgress((prev) => ({
      ...prev,
      completedChallenges: [...prev.completedChallenges, reward.challengeId],
      totalXP: prev.totalXP + reward.xp
    }));
  };

  const onSaveProgress = async (state) => {
    setProgress(state);
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, progress: state })
      });
    } catch (error) {
      console.warn('Unable to sync progress', error);
    }
  };

  const dashboardProps = useMemo(() => ({ profile, progress, darkMode, toggleTheme, curriculum }), [profile, progress, darkMode]);

  return (
    <div className={darkMode ? 'bg-slate-950 text-slate-100' : 'bg-sky-50 text-slate-900'}>
      <div className="min-h-screen transition-colors duration-500">
        <Header darkMode={darkMode} toggleTheme={toggleTheme} profile={profile} />
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard {...dashboardProps} />} />
            <Route path="/map" element={<LearningMap curriculum={curriculum} progress={progress} />} />
            <Route path="/lesson/:worldId/:lessonId" element={<LessonDetail curriculum={curriculum} onCompleteChallenge={onCompleteChallenge} progress={progress} saveProgress={onSaveProgress} />} />
            <Route path="/parent" element={<ParentPanel profile={profile} progress={progress} />} />
            <Route path="*" element={<Dashboard {...dashboardProps} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
