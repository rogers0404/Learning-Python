import { useEffect, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { playRewardSound } from '../utils/sound.js';

const errorHints = [
  { match: 'SyntaxError', hint: 'Check for missing quotes, parentheses, or colons.' },
  { match: 'NameError', hint: 'Did you spell the variable or function name correctly?' },
  { match: 'IndentationError', hint: 'Make sure your code lines are aligned properly.' },
  { match: 'TypeError', hint: 'Try using the right type of value, like text with quotes or numbers without quotes.' }
];

function EditorPlayground({ starter, solution, onSuccess, challenge }) {
  const [code, setCode] = useState(starter);
  const [output, setOutput] = useState('Ready to run your code!');
  const [hint, setHint] = useState('Ask your AI mentor for help when stuck.');
  const [showSolution, setShowSolution] = useState(false);
  const outputRef = useRef(null);

  useEffect(() => {
    setCode(starter);
    setOutput('Ready to run your code!');
    setHint('Use the run button when you are ready.');
    setShowSolution(false);
  }, [starter]);

  const buildOutput = (text) => {
    setOutput((prev) => `${prev}\n${text}`);
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  };

  const runCode = async () => {
    try {
      setOutput('Running...');
      const outf = (text) => {
        buildOutput(text);
      };
      window.Sk.configure({
        output: outf,
        read: (x) => {
          if (window.Sk.builtinFiles === undefined || window.Sk.builtinFiles['files'][x] === undefined) {
            throw new Error(`File not found: '${x}'`);
          }
          return window.Sk.builtinFiles['files'][x];
        }
      });
      await window.Sk.misceval.asyncToPromise(() => window.Sk.importMainWithBody('<stdin>', false, code, true));
      setHint('Great job! Review the output and then complete the challenge when ready.');
    } catch (error) {
      const message = error.toString();
      const matched = errorHints.find((item) => message.includes(item.match));
      setHint(matched ? matched.hint : 'Try reading the message and checking your code carefully.');
      buildOutput(`Error: ${message}`);
    }
  };

  const handleReset = () => {
    setCode(starter);
    setOutput('Code reset. Ready to try again!');
    setHint('Start fresh and try running the starter code.');
  };

  return (
    <section className="space-y-4 rounded-[32px] border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold text-white">Python Playground</h3>
          <p className="mt-1 text-sm text-slate-400">Type code, run it, and see what your program does.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleReset} className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800/80">Reset</button>
          <button onClick={() => setShowSolution(!showSolution)} className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">{showSolution ? 'Hide Solution' : 'Show Solution'}</button>
          <button onClick={runCode} className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Run</button>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-3">
        <CodeMirror
          value={code}
          height="320px"
          theme="dark"
          extensions={[python()]}
          onChange={setCode}
          className="rounded-3xl bg-slate-950"
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl bg-slate-950/90 p-4">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Console</p>
          <pre ref={outputRef} className="mt-3 max-h-44 overflow-y-auto whitespace-pre-wrap text-sm text-slate-200">{output}</pre>
        </div>
        <div className="rounded-3xl bg-slate-950/90 p-4">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Hint</p>
          <p className="mt-3 text-sm text-slate-200">{hint}</p>
          <div className="mt-4 rounded-2xl bg-slate-900/90 p-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Goal</p>
            <p className="mt-2">{challenge.objective}</p>
          </div>
          {showSolution && (
            <div className="mt-4 rounded-2xl bg-slate-900/90 p-3 text-sm text-slate-300">
              <p className="font-semibold text-white">Solution</p>
              <pre className="mt-2 whitespace-pre-wrap">{solution}</pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default EditorPlayground;
