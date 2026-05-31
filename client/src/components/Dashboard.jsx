import { Link } from 'react-router-dom';
import BadgeList from './BadgeList.jsx';

function Dashboard({ profile, progress, darkMode, toggleTheme, curriculum }) {
  const nextWorld = curriculum.find((world) => !progress.unlockedWorlds.includes(world.id));
  const upcoming = nextWorld ? nextWorld.title : 'All worlds unlocked!';

  return (
    <main className="space-y-6 pb-16">
      <section className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl transition-colors duration-500">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            <p className="uppercase tracking-[0.35em] text-cyan-300/80">Welcome back, {profile.name}!</p>
            <h2 className="text-4xl font-bold text-white">Your coding adventure is ready.</h2>
            <p className="max-w-2xl text-slate-300">Complete lessons, earn badges, and unlock new worlds while learning Python step by step with friendly mentor advice and playful animations.</p>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-2xl bg-cyan-500/15 px-3 py-2 text-sm text-cyan-200">XP {profile.xp}</span>
              <span className="rounded-2xl bg-amber-500/15 px-3 py-2 text-sm text-amber-200">Coins {profile.coins}</span>
              <span className="rounded-2xl bg-violet-500/15 px-3 py-2 text-sm text-violet-200">Badge count {profile.badges.length}</span>
            </div>
          </div>
          <div className="rounded-[28px] bg-slate-800/90 p-5 shadow-xl ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Progress</p>
                <p className="text-2xl font-semibold text-white">Level {profile.level}</p>
              </div>
              <div className="text-right text-sm text-slate-300">
                <p>{profile.streak} day streak</p>
                <p>{progress.completedChallenges.length} challenges done</p>
              </div>
            </div>
            <div className="mt-6 rounded-full bg-slate-700/80 p-1">
              <div className="h-4 rounded-full bg-cyan-400 transition-all duration-500" style={{ width: `${Math.min(100, (profile.xp % 100) + 10)}%` }}></div>
            </div>
            <p className="mt-3 text-sm text-slate-400">Keep going to unlock: {upcoming}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">Daily mission</p>
              <h3 className="text-2xl font-semibold text-white">Complete a lesson or finish a mini challenge.</h3>
            </div>
            <span className="rounded-2xl bg-emerald-500/15 px-3 py-2 text-sm text-emerald-200">Streak +1</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/70 p-5">
              <h4 className="text-lg font-semibold text-white">Current world</h4>
              <p className="mt-2 text-slate-300">{curriculum.find((world) => progress.unlockedWorlds.includes(world.id))?.title}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/70 p-5">
              <h4 className="text-lg font-semibold text-white">Next reward</h4>
              <p className="mt-2 text-slate-300">Unlock a new avatar skin after 4 more lessons.</p>
            </div>
          </div>
        </div>

        <aside className="space-y-4 rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <div className="rounded-3xl bg-slate-950/80 p-4">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Badges</p>
            <BadgeList badges={profile.badges} />
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-300/80">Study tips</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>• Try one lesson every day.</li>
              <li>• Use the hint button when stuck.</li>
              <li>• Ask your AI buddy for encouragement.</li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Your learning map</h3>
          <p className="mt-2 text-slate-400">Travel through eight coding worlds and collect achievement badges.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {curriculum.slice(0, 4).map((world) => (
              <div key={world.id} className="rounded-3xl bg-slate-950/80 p-4 shadow-inner ring-1 ring-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">World {world.id}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{world.title}</p>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-cyan-500/15 text-center text-lg leading-12 text-cyan-200">{world.id}</div>
                </div>
                <p className="mt-4 text-sm text-slate-300">{world.subtitle}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/map" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Explore the map</Link>
            <Link to="/parent" className="rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-400">Open parent panel</Link>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Mini project</h3>
          <p className="mt-2 text-slate-300">{curriculum[0].miniProject} is waiting to be built with your new skills.</p>
          <div className="mt-5 overflow-hidden rounded-3xl bg-slate-950/90 p-4">
            <div className="mb-4 rounded-3xl bg-slate-800/70 p-4 text-slate-100 shadow-inner">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Your AI tutor says</p>
              <p className="mt-2 text-sm">"Keep stacking your lessons and you’ll unlock the next world in no time!"</p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-slate-900/90 p-4 text-slate-300">
              <p className="text-sm font-semibold text-white">Tip</p>
              <p className="mt-2">Use the code playground to test ideas quickly and learn from friendly hints.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
