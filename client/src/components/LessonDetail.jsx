import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EditorPlayground from './EditorPlayground.jsx';
import AIHelper from './AIHelper.jsx';

function LessonDetail({ curriculum, onCompleteChallenge, progress, saveProgress }) {
  const { worldId, lessonId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('This lesson is ready to help you learn with friendly guidance.');

  const selectedWorld = useMemo(() => curriculum.find((world) => String(world.id) === worldId), [curriculum, worldId]);
  const selectedTopic = useMemo(() => selectedWorld?.topics.find((topic) => topic.id === lessonId), [selectedWorld, lessonId]);
  const challenge = selectedTopic?.lesson.challenge;
  const lesson = selectedTopic?.lesson;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lessonId]);

  if (!selectedWorld || !selectedTopic) {
    return (
      <main className="space-y-6 pb-16">
        <section className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
          <h2 className="text-3xl font-semibold text-white">Lesson not found</h2>
          <p className="mt-3 text-slate-400">Choose a lesson from the learning map to continue your Python journey.</p>
          <button onClick={() => navigate('/map')} className="mt-6 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950">Back to Map</button>
        </section>
      </main>
    );
  }

  const handleComplete = () => {
    if (!progress.completedChallenges.includes(challenge.reward.challengeId)) {
      onCompleteChallenge(challenge.reward);
      setMessage('Nice work! Your reward has been added and the world feels brighter!');
      const nextWorldId = selectedWorld.id + 1;
      if (!progress.unlockedWorlds.includes(nextWorldId)) {
        saveProgress({
          ...progress,
          unlockedWorlds: [...progress.unlockedWorlds, nextWorldId]
        });
      }
    } else {
      setMessage('You already completed this challenge. Keep exploring the map!');
    }
  };

  return (
    <main className="space-y-6 pb-16">
      <section className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">{selectedWorld.title} • {selectedTopic.title}</p>
            <h2 className="mt-3 text-4xl font-semibold text-white">{selectedTopic.title}</h2>
            <p className="mt-3 max-w-2xl text-slate-300">{selectedTopic.description}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 text-sm text-slate-300">
            <p className="uppercase tracking-[0.35em] text-slate-400">Challenge </p>
            <p className="mt-3 font-semibold text-white">{challenge.title}</p>
            <p className="mt-2">Reward: {challenge.reward.xp} XP, {challenge.reward.coins} coins</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Lesson explanation</h3>
            <p className="mt-4 text-slate-300 leading-7">{lesson.explanation}</p>
            <div className="mt-4 rounded-3xl bg-slate-950/90 p-4 text-slate-100">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Example code</p>
              <pre className="mt-2 overflow-x-auto text-sm text-slate-200">{lesson.example}</pre>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Interactive exercise</h3>
            <p className="mt-3 text-slate-300">{lesson.exercise}</p>
            <div className="mt-4 space-y-3 rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-200">
              {lesson.quiz.map((question, index) => (
                <div key={index}>
                  <p className="font-semibold text-white">{question.question}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {question.choices.map((choice) => (
                      <span key={choice} className="rounded-full bg-slate-800 px-3 py-2 text-xs text-slate-300">{choice}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <EditorPlayground starter={challenge.starter} solution={challenge.solution} onSuccess={() => {}} challenge={challenge} />

          <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">Challenge mission</h3>
                <p className="mt-3 text-slate-300">{challenge.story}</p>
              </div>
              <button onClick={handleComplete} className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">Mark challenge complete</button>
            </div>
            <div className="mt-4 text-sm text-slate-400">Success: {challenge.objective}</div>
          </div>
        </div>

        <aside className="space-y-6">
          <AIHelper message={message} />
          <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Quick guide</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Read the example first.</li>
              <li>• Try the starter code in the playground.</li>
              <li>• Use hints when the code does not run.</li>
              <li>• Complete the challenge and earn rewards.</li>
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default LessonDetail;
