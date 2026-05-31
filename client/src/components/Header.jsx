import { NavLink } from 'react-router-dom';

function Header({ darkMode, toggleTheme, profile }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-md transition-colors duration-500 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Python Kid Academy</p>
          <h1 className="text-xl font-semibold tracking-tight text-white">Island of Code Adventures</h1>
        </div>
        <nav className="flex items-center gap-3 text-sm">
          <NavLink className={({ isActive }) => `rounded-full px-3 py-2 transition ${isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'}`} to="/">Dashboard</NavLink>
          <NavLink className={({ isActive }) => `rounded-full px-3 py-2 transition ${isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'}`} to="/map">World Map</NavLink>
          <NavLink className={({ isActive }) => `rounded-full px-3 py-2 transition ${isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'}`} to="/parent">Parent Hub</NavLink>
          <button onClick={toggleTheme} className="rounded-full bg-slate-800/80 px-3 py-2 text-xs text-slate-200 transition hover:bg-slate-700/90">
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </nav>
        <div className="flex items-center gap-3 rounded-3xl bg-slate-900/80 px-4 py-3 text-sm shadow-glow">
          <span className="text-2xl">{profile.avatar}</span>
          <div>
            <p className="font-semibold text-white">{profile.name}</p>
            <p className="text-slate-400">Level {profile.level} · {profile.streak} day streak</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
