function BadgeList({ badges }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {badges.map((badge) => (
        <div key={badge} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-sm text-slate-200 shadow-sm">
          <p className="font-semibold text-white">{badge}</p>
          <p className="text-slate-400">Badge earned for learning progress.</p>
        </div>
      ))}
    </div>
  );
}

export default BadgeList;
