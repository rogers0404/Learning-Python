function AIHelper({ message }) {
  return (
    <div className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 p-5 text-slate-100 shadow-sm backdrop-blur-sm">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">AI Mentor</p>
      <p className="mt-3 text-sm leading-6 text-slate-100">{message}</p>
    </div>
  );
}

export default AIHelper;
