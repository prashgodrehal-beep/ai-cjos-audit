import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Scale,
  Brain,
  Zap,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Flag,
  Target,
  ShieldCheck,
  Timer,
  BarChart3,
  Info,
  Calendar,
  ExternalLink
} from 'lucide-react';

const Audit = () => {
  const [view, setView] = useState('home'); // 'home', 'audit', 'results'
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const sections = [
    {
      title: "1. First Filter: Classify the Work",
      description: "Pick a specific decision you are facing right now. Answer these questions BEFORE you touch AI to see where it belongs.",
      groups: [
        {
          label: "A. Is this 'Safe to Delegate'?",
          questions: [
            { id: 'q1', text: "The rules for this choice are clear and stable.", type: 'check' },
            { id: 'q2', text: "This is a repeatable process I've done before.", type: 'check' },
            { id: 'q3', text: "Success can be measured with objective data.", type: 'check' }
          ]
        },
        {
          label: "B. Is this 'Judgment Territory'?",
          questions: [
            { id: 'q4', text: "This choice involves human trust, ethics, or reputation.", type: 'judgment', warning: true },
            { id: 'q4b', text: "There is no 'correct' answer, only difficult trade-offs.", type: 'judgment', warning: true }
          ]
        }
      ],
      tip: "If section B is true, AI can only be a challenger. You must remain the decider."
    },
    {
      title: "2. The 'System 1' Trap",
      description: "Detect if you are letting the AI's confidence override your actual thinking.",
      groups: [
        {
          label: "Are you outsourcing your thinking?",
          questions: [
            { id: 'q5', text: "I felt a sense of relief when the AI gave me an answer.", type: 'redflag' },
            { id: 'q6', text: "The AI sounds confident, so I'm tempted to just use it.", type: 'redflag' },
            { id: 'q7', text: "I'm skipping my own research to save time on this.", type: 'redflag' }
          ]
        }
      ],
      tip: "Danger: Anchoring on AI output before forming your own view is a leadership leak."
    },
    {
      title: "3. The Mandatory Judgment Loop",
      description: "Follow this loop for any decision that has long-term consequences.",
      groups: [
        {
          label: "Human-in-the-Loop Checklist",
          questions: [
            { id: 'q8', text: "I wrote my own view down BEFORE prompting the AI.", type: 'check' },
            { id: 'q9', text: "I asked the AI to find flaws in my logic, not to decide.", type: 'check' },
            { id: 'q10', text: "I added context AI cannot know (Office politics, trust, timing).", type: 'check' }
          ]
        }
      ],
      tip: "Method: AI should critique your judgment, not replace it."
    },
    {
      title: "4. The Buffett Test",
      description: "The Gold Standard for high-level executive leadership.",
      groups: [
        {
          label: "Ownership & Principles",
          questions: [
            { id: 'q11', text: "I would make this same call even if the AI disagreed.", type: 'check' },
            { id: 'q12', text: "I can defend this to the Board without referencing AI.", type: 'check' },
            { id: 'q13', text: "This choice aligns with our long-term vision, not just fast data.", type: 'check' }
          ]
        }
      ],
      tip: "Principle: Delegate everything procedural. Retain everything consequential."
    }
  ];

  const handleToggle = (id) => {
    setAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateResult = () => {
    const redFlagCount = ['q5', 'q6', 'q7'].filter(id => answers[id]).length;
    const missedSteps = ['q8', 'q9', 'q10', 'q11', 'q12', 'q13'].filter(id => !answers[id]).length;
    const isJudgmentTerritory = answers['q4'] || answers['q4b'];

    if (redFlagCount > 0) return 'danger';
    if (isJudgmentTerritory && missedSteps > 1) return 'warning';
    if (!isJudgmentTerritory && missedSteps > 3) return 'warning';
    return 'safe';
  };

  const nextStep = () => {
    if (step < sections.length - 1) setStep(step + 1);
    else setView('results');
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setView('home');
  };

  // --- Home View ---
  if (view === 'home') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 flex flex-col items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <header className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-sm font-black uppercase tracking-widest mb-8">
              <ShieldCheck className="w-4 h-4" /> Executive Firewall
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
              The CEO <br />
              <span className="text-blue-600 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Judgment Audit</span>
            </h1>
            <p className="text-2xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              Are you delegating tasks — or outsourcing your judgment?
              Run this 3-minute check for your next major decision.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <Brain className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Restore Your IQ</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Stop the "Bandwidth Tax" that lowers executive performance by up to 14 points.
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <Target className="w-10 h-10 text-indigo-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Set the Filter</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Learn exactly what to delegate to AI and what must remain on your desk.
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <Zap className="w-10 h-10 text-amber-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Lead the Shift</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Move from managing heads to orchestrating high-value judgment systems.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button
              onClick={() => setView('audit')}
              className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-2xl shadow-2xl shadow-blue-500/30 transition-all flex items-center gap-4 transform hover:scale-105"
            >
              Start Diagnostic <ArrowRight className="w-8 h-8" />
            </button>
            <div className="flex items-center gap-6 text-slate-400 font-bold text-xs uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><Timer className="w-4 h-4" /> 3 Minutes</span>
              <span className="flex items-center gap-1.5"><BarChart3 className="w-4 h-4" /> Instant Results</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Results View ---
  if (view === 'results') {
    const result = calculateResult();
    const resultDetails = {
      danger: {
        title: "Danger: Psychological Outsourcing",
        color: "text-red-600",
        bg: "bg-red-50",
        border: "border-red-200",
        icon: <ShieldAlert className="w-12 h-12" />,
        text: "You are falling into the 'System 1 Trap.' You are leaning on AI for emotional relief or confidence, not for logic. This is where leaders lose their edge and pay the heaviest Bandwidth Tax."
      },
      warning: {
        title: "Warning: Strategy Gap",
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-200",
        icon: <AlertTriangle className="w-12 h-12" />,
        text: "You have correctly identified this as important territory, but you are skipping steps in the Strategic Loop. Without the 'Human-First' view, you are anchoring on the model's bias."
      },
      safe: {
        title: "Safe: The CJO Standard",
        color: "text-green-600",
        bg: "bg-green-50",
        border: "border-green-200",
        icon: <CheckCircle2 className="w-12 h-12" />,
        text: "Excellent. You are treating AI as a challenger, not a decider. By following the loop and avoiding emotional anchoring, you have protected the brand's 'Judgment Firewall'."
      }
    };

    const currentResult = resultDetails[result];

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <div className={`max-w-2xl w-full rounded-[2.5rem] p-12 border-2 ${currentResult.border} ${currentResult.bg} shadow-2xl transition-all`}>
          <div className={`${currentResult.color} mb-8 flex justify-center`}>
            {currentResult.icon}
          </div>
          <h2 className={`text-4xl font-black text-center mb-6 tracking-tight ${currentResult.color}`}>
            {currentResult.title}
          </h2>
          <p className="text-xl text-slate-700 text-center leading-relaxed mb-10 font-medium">
            {currentResult.text}
          </p>

          <div className="space-y-4 mb-10">
            <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest text-center">Your Strategic Correction</h4>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-slate-900 font-bold leading-relaxed italic text-center">
                "{result === 'danger' ? "STOP: Do not use AI for this decision today. Formulate your view in a blank notebook first." :
                  result === 'warning' ? "CHALLENGE: Go back and ask the AI specifically: 'What am I missing about the human politics of this choice?'" :
                    "PROCEED: You have effectively filtered the noise. Your strategic clarity is now the company's highest leverage asset."}"
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <a
              href="https://calendly.com/prashanthg/meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-blue-500/20 transition-all transform hover:scale-[1.02]"
            >
              <Calendar className="w-5 h-5" /> Schedule a Strategic Call <ExternalLink className="w-4 h-4 opacity-50" />
            </a>

            <button
              onClick={restart}
              className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
            >
              <RotateCcw className="w-5 h-5" /> Run New Audit
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Audit View ---
  const currentSection = sections[step];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
            <span>Audit Progress</span>
            <span>Step {step + 1} of {sections.length}</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / sections.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-slate-100 mb-8">
          <header className="mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 mb-4 tracking-tight">
              {currentSection.title}
            </h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              {currentSection.description}
            </p>
          </header>

          <div className="space-y-10 mb-12">
            {currentSection.groups.map((group, gIndex) => (
              <div key={gIndex} className="space-y-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                  {group.label}
                </h4>
                <div className="space-y-3">
                  {group.questions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => handleToggle(q.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${answers[q.id]
                          ? 'bg-blue-50 border-blue-500 shadow-sm'
                          : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                        }`}
                    >
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${answers[q.id] ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                        }`}>
                        {answers[q.id] && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                      <span className={`text-base font-bold leading-tight ${answers[q.id] ? 'text-blue-900' : 'text-slate-700'}`}>
                        {q.text}
                      </span>
                      {q.warning && !answers[q.id] && (
                        <div className="ml-auto">
                          <Flag className="w-4 h-4 text-amber-400" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 flex gap-4">
            <Info className="w-5 h-5 text-blue-500 shrink-0" />
            <p className="text-sm font-bold text-blue-800 leading-relaxed italic">
              {currentSection.tip}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center px-4">
          <button
            onClick={prevStep}
            disabled={step === 0}
            className={`flex items-center gap-2 font-black uppercase tracking-widest text-sm transition-all ${step === 0 ? 'opacity-0' : 'text-slate-400 hover:text-slate-950'
              }`}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={nextStep}
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-lg shadow-xl shadow-blue-600/20 transition-all flex items-center gap-3 transform hover:scale-105"
          >
            {step === sections.length - 1 ? "Get Results" : "Continue"} <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* CJO Branding */}
        <footer className="mt-20 text-center">
          <div className="flex items-center justify-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest mb-4">
            <Scale className="w-4 h-4" /> The Chief Judgment Officer
          </div>
          <p className="text-slate-300 font-bold text-[10px] uppercase tracking-widest">
            GROWTHASPIRE &copy; 2026 | BUILT FOR LEADERS
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Audit;