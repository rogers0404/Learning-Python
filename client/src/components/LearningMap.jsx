import { Link } from 'react-router-dom';

function LearningMap({ curriculum, progress }) {
  return (
    <main className="space-y-6 pb-16">
      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.6fr]">
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Learning Map</p>
              <h2 className="text-3xl font-semibold text-white">Worlds, lessons, and unlockable quests</h2>
            </div>
            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200">Tap a world to jump into a lesson.</span>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {curriculum.map((world) => {
              const unlocked = progress.unlockedWorlds.includes(world.id);
              return (
                <div key={world.id} className={`group rounded-[32px] border p-6 shadow-xl transition ${unlocked ? 'border-cyan-500/20 bg-slate-950/80 hover:-translate-y-1 hover:border-cyan-400/40' : 'border-slate-800 bg-slate-900/70 opacity-80'} `}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-400">World {world.id}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{world.title}</h3>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-lg text-cyan-200">{world.id}</div>
                  </div>
                  <p className="mt-4 text-sm text-slate-300">{world.subtitle}</p>
                  <div className="mt-4 space-y-2 text-sm text-slate-400">
                    <p>Mini project: <span className="text-slate-100">{world.miniProject}</span></p>
                    <p>{unlocked ? 'Unlocked ✔️' : 'Locked 🔒'}</p>
                  </div>
                  <div className="mt-5">
                    {unlocked ? (
                      <Link to={`/lesson/${world.id}/${world.topics[0].id}`} className="inline-flex items-center rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                        Start first lesson
                      </Link>
                    ) : (
                      <button disabled className="inline-flex cursor-not-allowed items-center rounded-full bg-slate-700 px-4 py-2 text-sm text-slate-400">
                        Unlock later
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">Path progress</p>
          <div className="mt-4 space-y-4">
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Unlocked worlds</p>
              <p className="mt-2 text-xl font-semibold text-white">{progress.unlockedWorlds.length} / {curriculum.length}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Completed challenges</p>
              <p className="mt-2 text-xl font-semibold text-white">{progress.completedChallenges.length}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Total XP</p>
              <p className="mt-2 text-xl font-semibold text-white">{progress.totalXP}</p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default LearningMap;
