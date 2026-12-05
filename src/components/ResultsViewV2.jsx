import React from 'react';
import { 
  Download, 
  FileText, 
  ArrowRight, 
  Layers, 
  ChevronDown,
  ArrowUp,
  ShieldCheck,
  Star,
  Activity,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Copy,
  Check,
  Image as ImageIcon
} from 'lucide-react';
import { exportToPDF, exportToImage, exportToText, exportToJSON } from '../utils/export_v2';
import { QUESTIONS, QUESTION_NOTE_MAX_LENGTH } from '../data/questions';
import { VALUES_LIST } from '../data/dimensionsMap';

export default function ResultsViewV2({ results, answers, notes = {}, tradeoffAnswers, selectedValues, onRestart }) {
  const reportContentRef = React.useRef(null);
  const [showFullGabarito, setShowFullGabarito] = React.useState(false);
  const [showScrollButton, setShowScrollButton] = React.useState(false);
  const [showCalcModal, setShowCalcModal] = React.useState(false);
  const [showRestartModal, setShowRestartModal] = React.useState(false);
  const [aiInsight, setAiInsight] = React.useState('');
  const [includeAiInExport, setIncludeAiInExport] = React.useState(true);
  const [aiError, setAiError] = React.useState('');
  const [isGeneratingInsight, setIsGeneratingInsight] = React.useState(false);
  const [copyState, setCopyState] = React.useState('');
  const [isExportingReport, setIsExportingReport] = React.useState(false);
  const [reportExportError, setReportExportError] = React.useState('');

  React.useEffect(() => {
    if (!showRestartModal) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setShowRestartModal(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showRestartModal]);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      if (scrollPosition > (documentHeight - windowHeight) * 0.8) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper para cor de barra
  const getBarGradient = (score) => {
    if (score > 60) return "from-sky-500 to-indigo-600";
    if (score < 40) return "from-rose-500 to-red-600";
    return "from-amber-400 to-orange-500";
  };

  const getValuesText = () => {
    return selectedValues.map(v => {
      const val = VALUES_LIST.find(item => item.id === v);
      return val ? val.text : v;
    });
  };

  const handleGenerateInsight = async () => {
    setIsGeneratingInsight(true);
    setAiError('');
    setAiInsight('');
    setCopyState('');

    try {
      const response = await fetch('/api/gemini-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dimensions: Object.fromEntries(
            Object.entries(results.dimensions).map(([key, axis]) => [key, axis.score])
          ),
          values: selectedValues,
          pragmatismScore: results.pragmatism.score,
          pragmatismLevel: results.pragmatism.style,
          notes: Object.entries(notes)
            .filter(([, text]) => typeof text === 'string' && text.trim())
            .map(([questionId, text]) => ({
              questionId: Number(questionId),
              text: text.slice(0, QUESTION_NOTE_MAX_LENGTH)
            }))
        })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Não foi possível gerar a análise agora.');
      }

      setAiInsight(data.insight);
      setIncludeAiInExport(true);
    } catch (error) {
      setAiError(error.message || 'Não foi possível gerar a análise agora.');
    } finally {
      setIsGeneratingInsight(false);
    }
  };

  const handleExportPdf = () => {
    setReportExportError('');
    try {
      const insightToExport = includeAiInExport ? aiInsight : '';
      exportToPDF(results, answers, notes, tradeoffAnswers, selectedValues, false, 'Participante', insightToExport);
    } catch (error) {
      setReportExportError(error.message || 'Não foi possível gerar o PDF.');
    }
  };

  const handleExportImage = async () => {
    setIsExportingReport(true);
    setReportExportError('');
    try {
      await exportToImage(reportContentRef.current, includeAiInExport && Boolean(aiInsight));
    } catch (error) {
      setReportExportError(error.message || 'Não foi possível gerar a imagem do relatório.');
    } finally {
      setIsExportingReport(false);
    }
  };

  const handleCopyInsight = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('unsupported');
      return;
    }

    try {
      await navigator.clipboard.writeText(aiInsight);
      setCopyState('copied');
    } catch (error) {
      setCopyState('error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-16">
      <div id="report-content" ref={reportContentRef} className="space-y-8">
        
        {/* CABEÇALHO DO PERFIL */}
        <div className="bg-transparent sm:bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border-none sm:border border-indigo-500/30 rounded-none sm:rounded-3xl p-2 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 hidden sm:block"></div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-medium text-indigo-300">
              Diagnóstico Multidimensional V2
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Perfil Político</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white flex flex-wrap items-center gap-2 sm:gap-3">
              <span>{results.generalLabel}</span>
            </h1>
          </div>
        </div>

        {/* ESTRUTURA DE 2 COLUNAS: VALORES e ESTILO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Valores */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4 text-amber-400">
              <Star className="w-5 h-5" />
              <h3 className="font-bold text-lg text-white">Valores Predominantes</h3>
            </div>
            <ul className="space-y-3">
              {getValuesText().map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300 bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold shrink-0">
                    {i + 1}
                  </div>
                  <span className="font-medium text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Estilo Político */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4 text-indigo-400">
              <Activity className="w-5 h-5" />
              <h3 className="font-bold text-lg text-white">Estilo Político</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
                  <span>Pragmatismo</span>
                  <span className="text-indigo-400">{results.pragmatism.score}/100</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${results.pragmatism.score}%` }}
                  />
                </div>
              </div>

              <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-xl">
                <h4 className="text-indigo-300 font-bold mb-2">{results.pragmatism.style}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {results.pragmatism.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* DIMENSÕES - BARRAS DE 0 a 100 */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Posicionamento por Eixo</h2>
            <p className="text-sm text-slate-400">Como você se localiza em cada dimensão ideológica independente (0 a 100).</p>
          </div>

          <div className="space-y-8">
            {Object.keys(results.dimensions).map(axisKey => {
              const axis = results.dimensions[axisKey];
              return (
                <div key={axisKey} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="font-bold text-slate-200">{axis.name}</h3>
                      <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{axis.label}</span>
                    </div>
                    <span className="text-xl font-mono font-bold text-white">{axis.score}</span>
                  </div>

                  <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                    {/* Linha do centro */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-600/50 z-10" />
                    
                    {/* Barra de progresso */}
                    <div 
                      className={`absolute left-0 top-0 bottom-0 rounded-full bg-gradient-to-r ${getBarGradient(axis.score)} transition-all duration-1000`}
                      style={{ width: `${axis.score}%` }}
                    />
                  </div>
                  
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    <span>{axis.leftLabel}</span>
                    <span>{axis.rightLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <section className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Uma leitura personalizada com IA</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              O Gemini vai interpretar seus eixos, valores, pragmatismo e notas curtas (até 350 caracteres por
              questão). Suas respostas individuais não são enviadas.
            </p>
          </div>
          <button
            onClick={handleGenerateInsight}
            disabled={isGeneratingInsight}
            data-html2canvas-ignore="true"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-wait text-white font-semibold text-sm transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            {isGeneratingInsight ? 'Gerando análise...' : aiInsight ? 'Gerar novamente' : 'Gerar análise com Gemini'}
          </button>
          {aiError && (
            <p role="alert" data-html2canvas-ignore="true" className="text-sm text-rose-300">{aiError}</p>
          )}
          {aiInsight && (
          <div id="ai-insight-content" className="rounded-2xl border border-slate-700 bg-slate-950/70 p-5 sm:p-6">
              <div className="select-text text-sm sm:text-base text-slate-200 leading-7 whitespace-pre-wrap">
                {aiInsight}
              </div>
              <div data-html2canvas-ignore="true" className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={handleCopyInsight}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
                >
                  {copyState === 'copied' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copyState === 'copied' ? 'Copiado' : 'Copiar interpretação'}
                </button>
                <span aria-live="polite" className="text-xs text-slate-400">
                  {copyState === 'copied' && 'Texto copiado para a área de transferência.'}
                  {copyState === 'unsupported' && 'Selecione o texto da interpretação para copiá-lo.'}
                  {copyState === 'error' && 'Não foi possível copiar automaticamente. Selecione o texto para copiá-lo.'}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* CONTROLES / BOTÕES */}
        <div data-html2canvas-ignore="true" className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-3 items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Download className="w-4 h-4 text-indigo-400" />
              Baixar relatório{aiInsight ? includeAiInExport ? ' com análise IA' : ' sem análise IA' : ''}
            </div>
            {aiInsight && (
              <label className="inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAiInExport}
                  onChange={(event) => setIncludeAiInExport(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-500 focus:ring-indigo-500"
                />
                Incluir análise do Gemini no arquivo
              </label>
            )}
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExportingReport || isGeneratingInsight}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-wait text-white font-semibold text-sm transition-all"
              >
                <FileText className="w-4 h-4" />
                PDF{aiInsight && includeAiInExport ? ' + IA' : ''}
              </button>
              <button
                type="button"
                onClick={handleExportImage}
                disabled={isExportingReport || isGeneratingInsight}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-wait text-slate-200 font-semibold text-sm transition-all"
              >
                <ImageIcon className="w-4 h-4" />
                PNG{aiInsight && includeAiInExport ? ' + IA' : ''}
              </button>
            </div>
            {reportExportError && (
              <p role="alert" className="text-sm text-rose-300">{reportExportError}</p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCalcModal(true)}
              className="inline-flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 px-3 py-2 rounded-lg hover:bg-indigo-500/10 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Como o cálculo é feito?
            </button>
            <button
              onClick={() => setShowRestartModal(true)}
              className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Refazer Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Modal: Entenda o Cálculo */}
      {showCalcModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 sm:border border-slate-700 sm:rounded-2xl p-6 sm:p-8 w-full h-full sm:h-auto sm:max-h-[85vh] max-w-2xl overflow-y-auto space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setShowCalcModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="flex items-center gap-3 text-indigo-400">
              <HelpCircle className="w-6 h-6" />
              <h2 className="text-xl font-bold text-white">Nova Arquitetura V2</h2>
            </div>
            
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>O <strong>Quizpolis V2</strong> não tenta adivinhar se você é "Esquerda" ou "Direita" em uma única linha reta. Ele divide sua ideologia em <strong>3 camadas</strong>:</p>
              
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h3 className="font-semibold text-slate-100 flex items-center gap-2"><Layers className="w-4 h-4 text-sky-400" /> 1. Camada A — Posição (Os 7 Eixos)</h3>
                <p>O quiz avalia de 0 a 100 a sua inclinação em 7 temas vitais e independentes (Economia, Tributação, Liberdade, etc). Cada resposta tem pesos diferentes: responder a favor do mercado pontua no eixo 'Economia', mas responder 'Depende' não afeta a sua posição ideológica, apenas seu pragmatismo.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h3 className="font-semibold text-slate-100 flex items-center gap-2"><Star className="w-4 h-4 text-amber-400" /> 2. Camada B — Valores Principais</h3>
                <p>Medimos não apenas o que você acha das políticas, mas os ideais que você coloca em primeiro lugar na hora de tomar decisões difíceis (ex: Proteção Social x Crescimento).</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h3 className="font-semibold text-slate-100 flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-400" /> 3. Camada C — Estilo Político (Pragmatismo)</h3>
                <p>Capturamos as vezes em que você escolheu respostas mediadoras, condicionais e de *trade-off* (concessões). Isso gera seu índice de Pragmatismo, diferenciando dogmáticos que repetem discursos daqueles que ajustam a política ao contexto.</p>
              </div>
            </div>
            <div className="pt-2 flex justify-end">
              <button onClick={() => setShowCalcModal(false)} className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all">
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}

      {showRestartModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowRestartModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="restart-modal-title"
            aria-describedby="restart-modal-description"
            className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-300">
              <RotateCcw className="h-6 w-6" />
            </div>
            <h2 id="restart-modal-title" className="text-xl font-bold text-white">
              Refazer o questionário?
            </h2>
            <p id="restart-modal-description" className="mt-3 text-sm leading-relaxed text-slate-300">
              Suas respostas e o resultado atual serão apagados, e você voltará ao início. Essa ação não pode ser desfeita.
            </p>
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                autoFocus
                onClick={() => setShowRestartModal(false)}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={onRestart}
                className="rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
              >
                Sim, refazer
              </button>
            </div>
          </div>
        </div>
      )}

      {showScrollButton && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-4 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 shadow-2xl transition-all z-50 hover:scale-105 active:scale-95 animate-in slide-in-from-bottom-5"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
