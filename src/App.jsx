import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  HelpCircle, 
  Layers, 
  RotateCcw, 
  Compass, 
  ListOrdered,
  ChevronRight,
  Info,
  Lock,
  Check,
  Instagram,
  Github
} from 'lucide-react';

import { QUESTIONS, DIMENSIONS, QUESTION_NOTE_MAX_LENGTH } from './data/questions';
import { calculateQuizResultsV2 } from './utils/scoring_v2';
import WelcomeModal from './components/WelcomeModal';
import QuestionCard from './components/QuestionCard';
import TradeoffsForm from './components/TradeoffsForm';
import ValuesForm from './components/ValuesForm';
import ResultsViewV2 from './components/ResultsViewV2';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // 'welcome' | 'quiz' | 'tradeoffs' | 'values' | 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [blockTransitionId, setBlockTransitionId] = useState(0);
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState({});
  const [tradeoffAnswers, setTradeoffAnswers] = useState({});
  const [selectedValues, setSelectedValues] = useState([]);
  const [results, setResults] = useState(null);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  // Carregar do localStorage se houver progresso prévio
  useEffect(() => {
    try {
      const saved = localStorage.getItem('quizpolis_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.consentAccepted === true) setConsentAccepted(true);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)) {
          setNotes(Object.fromEntries(
            Object.entries(parsed.notes).map(([questionId, note]) => [
              questionId,
              typeof note === 'string' ? note.slice(0, QUESTION_NOTE_MAX_LENGTH) : ''
            ])
          ));
        }
        if (parsed.tradeoffAnswers) setTradeoffAnswers(parsed.tradeoffAnswers);
        if (parsed.selectedValues) setSelectedValues(parsed.selectedValues);
        if (parsed.currentScreen && parsed.consentAccepted === true) setCurrentScreen(parsed.currentScreen);
        if (parsed.currentQuestionIndex !== undefined) setCurrentQuestionIndex(parsed.currentQuestionIndex);
        if (parsed.results) {
          setResults(calculateQuizResultsV2(
            parsed.answers || {},
            parsed.tradeoffAnswers || {},
            parsed.selectedValues || []
          ));
        }
      }
    } catch (e) {
      console.warn("Could not load previous session", e);
    } finally {
      setSessionLoaded(true);
    }
  }, []);

  // Salvar no localStorage conforme o usuário responde e navega
  useEffect(() => {
    if (!sessionLoaded) return;
    try {
      localStorage.setItem('quizpolis_session', JSON.stringify({ 
        answers, 
        notes, 
        tradeoffAnswers,
        selectedValues,
        currentScreen, 
        currentQuestionIndex,
        results,
        consentAccepted
      }));
    } catch (e) {
      // Ignorar erros de quota
    }
  }, [answers, notes, tradeoffAnswers, selectedValues, currentScreen, currentQuestionIndex, results, consentAccepted, sessionLoaded]);

  const handleStart = () => {
    if (!consentAccepted) return;
    setCurrentScreen('quiz');
  };

  const handleSelectAnswer = (value) => {
    const q = QUESTIONS[currentQuestionIndex];
    setAnswers(prev => ({
      ...prev,
      [q.id]: value
    }));
  };

  const handleSaveNote = (text) => {
    const q = QUESTIONS[currentQuestionIndex];
    setNotes(prev => ({
      ...prev,
      [q.id]: text.slice(0, QUESTION_NOTE_MAX_LENGTH)
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      if (QUESTIONS[currentQuestionIndex].block !== QUESTIONS[currentQuestionIndex + 1].block) {
        setBlockTransitionId(prev => prev + 1);
      }
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentScreen('tradeoffs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      if (QUESTIONS[currentQuestionIndex].block !== QUESTIONS[currentQuestionIndex - 1].block) {
        setBlockTransitionId(prev => prev + 1);
      }
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinishQuiz = () => {
    // Agora o scoring_v2 usa answers, tradeoffAnswers e selectedValues
    const calculated = calculateQuizResultsV2(answers, tradeoffAnswers, selectedValues);
    setResults(calculated);
    setCurrentScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Confetti comemorativo de diagnóstico gerado
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  const handleRestart = () => {
    setAnswers({});
    setNotes({});
    setTradeoffAnswers({});
    setSelectedValues([]);
    setResults(null);
    setCurrentQuestionIndex(0);
    setCurrentScreen('welcome');
    localStorage.removeItem('quizpolis_session');
  };

  const totalQuestions = QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / totalQuestions) * 100;
  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans relative">
      
      {/* Barra de Progresso Global (visível apenas durante o quiz) */}
      {(currentScreen === 'quiz' || currentScreen === 'tradeoffs' || currentScreen === 'values') && (
        <div className="fixed top-0 left-0 w-full h-1 bg-slate-900 z-50">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${currentScreen === 'tradeoffs' ? 90 : currentScreen === 'values' ? 100 : progressPercentage}%` }}
          />
        </div>
      )}

      <div
        role="img"
        aria-label="Quizpolis"
        className="fixed top-3 right-3 sm:top-4 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-slate-950/85 px-2.5 py-2 text-indigo-300 shadow-lg shadow-slate-950/30 backdrop-blur-md sm:px-3"
      >
        <Compass className="h-5 w-5" strokeWidth={2.2} />
        <span className="hidden md:inline text-sm font-bold tracking-wide text-slate-100">Quizpolis</span>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-16 pb-6 sm:py-10 flex flex-col justify-center">
        {currentScreen === 'welcome' && (
          <WelcomeModal
            onStart={handleStart}
            consentAccepted={consentAccepted}
            onConsentChange={setConsentAccepted}
          />
        )}

        {currentScreen === 'quiz' && currentQuestion && (
          <div className="space-y-6">
            {/* Progresso de Blocos Minimalista e Restrito */}
            <div className="flex items-center sm:justify-center gap-1.5 sm:gap-2.5 overflow-x-auto pb-4 scrollbar-none w-full border-b border-slate-800/40 mb-6">
              {[1, 2, 3, 4, 5, 6, 7].map((bNum) => {
                const bQuestions = QUESTIONS.filter(q => q.block === bNum);
                const isCurrentBlock = currentQuestion.block === bNum;
                const answeredInBlock = bQuestions.filter(q => answers[q.id] !== undefined).length;
                const isBlockDone = answeredInBlock === bQuestions.length;

                // Bloqueia se algum bloco anterior estiver incompleto
                let isLocked = false;
                if (bNum > 1) {
                  for (let prev = 1; prev < bNum; prev++) {
                    const prevQs = QUESTIONS.filter(q => q.block === prev);
                    const prevAnswered = prevQs.filter(q => answers[q.id] !== undefined).length;
                    if (prevAnswered < prevQs.length) {
                      isLocked = true;
                      break;
                    }
                  }
                }

                return (
                  <button
                    key={bNum}
                    disabled={isLocked}
                    onClick={() => {
                      if (!isLocked) {
                        const firstQIndex = QUESTIONS.findIndex(q => q.block === bNum);
                        if (firstQIndex !== -1) setCurrentQuestionIndex(firstQIndex);
                      }
                    }}
                    className={`px-3.5 py-2 rounded-xl border whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                      isCurrentBlock
                        ? 'bg-indigo-600/20 border-indigo-500 text-white font-bold'
                        : isLocked
                        ? 'bg-transparent border-slate-800/30 text-slate-600 cursor-not-allowed'
                        : isBlockDone
                        ? 'bg-slate-900 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {isLocked ? (
                      <Lock className="w-3.5 h-3.5 opacity-60" />
                    ) : (
                      <span>Bloco {bNum}</span>
                    )}
                    <span className="font-mono text-[10px] opacity-75">
                      ({answeredInBlock}/{bQuestions.length})
                    </span>
                  </button>
                );
              })}
            </div>

            <QuestionCard
              question={currentQuestion}
              currentIndex={currentQuestionIndex}
              totalQuestions={QUESTIONS.length}
              blockTransitionId={blockTransitionId}
              currentAnswer={answers[currentQuestion.id]}
              currentNote={notes[currentQuestion.id]}
              onSelectAnswer={handleSelectAnswer}
              onSaveNote={handleSaveNote}
              onNext={handleNext}
              onPrev={handlePrev}
              canGoNext={answers[currentQuestion.id] !== undefined && answers[currentQuestion.id] !== null}
              canGoPrev={currentQuestionIndex > 0}
            />
          </div>
        )}

        {currentScreen === 'tradeoffs' && (
          <TradeoffsForm
            tradeoffAnswers={tradeoffAnswers}
            onAnswer={(qId, ansId) => setTradeoffAnswers(prev => ({ ...prev, [qId]: ansId }))}
            onNext={() => {
              setCurrentScreen('values');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPrev={() => {
              setCurrentScreen('quiz');
              setCurrentQuestionIndex(QUESTIONS.length - 1);
            }}
          />
        )}

        {currentScreen === 'values' && (
          <ValuesForm
            selectedValues={selectedValues}
            onChange={setSelectedValues}
            onNext={handleFinishQuiz}
            onPrev={() => {
              setCurrentScreen('tradeoffs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentScreen === 'results' && results && (
          <ResultsViewV2
            results={results}
            answers={answers}
            notes={notes}
            tradeoffAnswers={tradeoffAnswers}
            selectedValues={selectedValues}
            onRestart={handleRestart}
          />
        )}
      </main>

      {/* Footer minimalista */}
      <footer className="border-t border-slate-900 py-6 px-4 text-center text-xs text-slate-400">
        <p>
          Quizpolis • Quiz de Alinhamento Político Multidimensional. O cálculo é feito no navegador; se você pedir uma análise por IA, um resumo dos resultados será enviado ao Google Gemini.
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <a
            href="https://www.instagram.com/will.aam/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Will Aam"
            title="Instagram"
            className="rounded-full border border-slate-800 bg-slate-900 p-2 text-slate-400 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/will-aam"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Will Aam"
            title="GitHub"
            className="rounded-full border border-slate-800 bg-slate-900 p-2 text-slate-400 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
