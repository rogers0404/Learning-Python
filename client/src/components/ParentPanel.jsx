function ParentPanel({ profile, progress }) {
  return (
    <main className="pb-16">
      <section className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">Parent & Teacher Hub</p>
            <h2 className="text-3xl font-semibold text-white">Track your student’s progress</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-200">XP Earned: {profile.xp}</div>
            <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-200">Challenges Done: {progress.completedChallenges.length}</div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Student summary</h3>
          <p className="mt-3 text-slate-300">{profile.name} is learning through story-based lessons and earns rewards for skill-building milestones.</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>• Current streak: {profile.streak} days</li>
            <li>• Level: {profile.level}</li>
            <li>• Active badges: {profile.badges.length}</li>
          </ul>
        </div>
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Analytics</h3>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            <div>
              <p className="text-slate-400">Total study time</p>
              <p className="mt-1 text-lg font-semibold text-white">{progress.timeMinutes} minutes</p>
            </div>
            <div>
              <p className="text-slate-400">Average XP per visit</p>
              <p className="mt-1 text-lg font-semibold text-white">{Math.max(10, Math.round(profile.xp / Math.max(1, progress.timeMinutes / 10)))} XP</p>
            </div>
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Completed items</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            {progress.completedChallenges.length > 0 ? (
              progress.completedChallenges.slice(-5).map((id) => (
                <div key={id} className="rounded-2xl bg-slate-950/80 p-3">Challenge ID: {id}</div>
              ))
            ) : (
              <p className="text-slate-400">No challenges completed yet.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ParentPanel;
