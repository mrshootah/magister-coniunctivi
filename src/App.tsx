import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Info,
  Home,
  Trophy,
  Scroll,
  Columns,
  Search,
  Sword,
  Shield
} from 'lucide-react';
import { EXERCISES, RULES, FORMS, Exercise } from './data';

type Mode = 'menu' | 'learn' | 'practice' | 'result';

export default function App() {
  const [mode, setMode] = useState<Mode>('menu');
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [shuffledExercises, setShuffledExercises] = useState<Exercise[]>([]);
  const [practiceCategory, setPracticeCategory] = useState<'All' | 'Hauptsatz' | 'Nebensatz'>('All');
  const [learnCategory, setLearnCategory] = useState<'Hauptsatz' | 'Nebensatz'>('Hauptsatz');

  useEffect(() => {
    if (mode === 'practice') {
      const filtered = practiceCategory === 'All' 
        ? EXERCISES 
        : EXERCISES.filter(e => e.category === practiceCategory);
      setShuffledExercises([...filtered].sort(() => Math.random() - 0.5));
      setCurrentExerciseIdx(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }, [mode, practiceCategory]);

  const currentExercise = shuffledExercises[currentExerciseIdx];

  const answerOptions = useMemo(() => {
    if (!currentExercise) return [];
    const correctType = currentExercise.type;
    const allTypes = Array.from(new Set(EXERCISES.filter(e => e.category === currentExercise.category).map(e => e.type)));
    const others = allTypes.filter(t => t !== correctType).sort(() => Math.random() - 0.5).slice(0, 5);
    return [correctType, ...others].sort();
  }, [currentExercise]);

  const handleAnswer = (type: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(type);
    if (type === currentExercise.type) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const nextExercise = () => {
    if (currentExerciseIdx < shuffledExercises.length - 1) {
      setCurrentExerciseIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setMode('result');
    }
  };

  const reset = () => {
    setMode('menu');
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2D2926] font-serif selection:bg-[#8B0000] selection:text-white overflow-x-hidden relative">
      {/* Ancient Rome Background Imagery */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <AnimatePresence mode="wait">
          <motion.div 
            key={mode === 'menu' ? 'menu-bg' : 'app-bg'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center grayscale-[0.2] sepia-[0.2]"
            style={{ 
              backgroundImage: mode === 'menu' 
                ? "url('https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1996&auto=format&fit=crop')" // Colosseum
                : "url('https://images.unsplash.com/photo-1515542641795-06ed223c38d7?q=80&w=1996&auto=format&fit=crop')" // Forum Romanum
            }} 
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF8]/90 via-[#FDFCF8]/60 to-[#FDFCF8]/95" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-40" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b-4 border-[#8B0000] z-50 px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={reset}>
          <div className="w-12 h-12 bg-[#8B0000] rounded-full flex items-center justify-center text-[#FFD700] shadow-inner group-hover:rotate-12 transition-transform">
            <Scroll size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter uppercase text-[#8B0000] font-display">Magister Coniunctivi</h1>
            <p className="text-[10px] font-sans font-black tracking-[0.3em] text-[#2D2926]/60 uppercase">Roma Aeterna • SPQR</p>
          </div>
        </div>
        {mode !== 'menu' && (
          <button 
            onClick={reset}
            className="flex items-center gap-2 px-6 py-2 rounded-full bg-[#8B0000] text-[#FFD700] hover:bg-[#6B0000] transition-all text-sm font-black uppercase tracking-widest shadow-md"
          >
            <Home size={18} />
            <span>Domus</span>
          </button>
        )}
      </header>

      <main className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto z-10">
        <AnimatePresence mode="wait">
          {mode === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-16 text-center py-6"
            >
              <div className="space-y-8">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-4 px-6 py-2 border-x-4 border-[#8B0000] text-[#8B0000] font-sans text-xs font-black tracking-[0.4em] uppercase bg-white/50 backdrop-blur-sm"
                >
                  <Sword size={16} /> Schola Latina <Shield size={16} />
                </motion.div>
                <h2 className="text-7xl sm:text-9xl font-black text-[#8B0000] tracking-tighter leading-none font-display">
                  AVE, <br/><span className="text-[#2D2926]">DISCIPULE!</span>
                </h2>
                <p className="text-xl text-[#2D2926]/80 max-w-2xl mx-auto leading-relaxed font-medium italic">
                  Tauche ein in die Welt der römischen Grammatik. Meistere den Konjunktiv in all seinen Facetten.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {/* Hauptsatz Section */}
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white/80 backdrop-blur-md p-10 border-t-8 border-[#8B0000] shadow-2xl space-y-8 relative overflow-hidden"
                >
                  <div className="absolute -right-10 -bottom-10 text-[#8B0000]/5 rotate-12">
                    <Sword size={200} />
                  </div>
                  <div className="flex items-center justify-center gap-4 text-[#8B0000]">
                    <Sword size={40} />
                    <h3 className="text-4xl font-black uppercase tracking-tight font-display">Hauptsatz</h3>
                  </div>
                  <p className="text-[#2D2926]/70 text-base font-medium leading-relaxed">
                    Lerne die Verwendung des Konjunktivs in unabhängigen Sätzen: Hortativ, Jussiv, Optativ, Potentialis und mehr.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                    <button 
                      onClick={() => { setLearnCategory('Hauptsatz'); setMode('learn'); }}
                      className="flex items-center justify-center gap-3 p-5 bg-white border-2 border-[#8B0000] text-[#8B0000] hover:bg-[#8B0000] hover:text-[#FFD700] transition-all group shadow-md"
                    >
                      <BookOpen size={24} className="group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-black uppercase tracking-widest">Erklärungen</span>
                    </button>
                    <button 
                      onClick={() => { setPracticeCategory('Hauptsatz'); setMode('practice'); }}
                      className="flex items-center justify-center gap-3 p-5 bg-[#8B0000] text-[#FFD700] hover:bg-[#6B0000] transition-all group shadow-md"
                    >
                      <GraduationCap size={24} className="group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-black uppercase tracking-widest">Übungen</span>
                    </button>
                  </div>
                </motion.div>

                {/* Nebensatz Section */}
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white/80 backdrop-blur-md p-10 border-t-8 border-[#2D2926] shadow-2xl space-y-8 relative overflow-hidden"
                >
                  <div className="absolute -right-10 -bottom-10 text-[#2D2926]/5 -rotate-12">
                    <Shield size={200} />
                  </div>
                  <div className="flex items-center justify-center gap-4 text-[#2D2926]">
                    <Shield size={40} />
                    <h3 className="text-4xl font-black uppercase tracking-tight font-display">Nebensatz</h3>
                  </div>
                  <p className="text-[#2D2926]/70 text-base font-medium leading-relaxed">
                    Vertiefe dein Wissen über abhängige Sätze: ut-Sätze, cum-Sätze, si-Sätze und die indirekte Rede.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                    <button 
                      onClick={() => { setLearnCategory('Nebensatz'); setMode('learn'); }}
                      className="flex items-center justify-center gap-3 p-5 bg-white border-2 border-[#2D2926] text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FFD700] transition-all group shadow-md"
                    >
                      <BookOpen size={24} className="group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-black uppercase tracking-widest">Erklärungen</span>
                    </button>
                    <button 
                      onClick={() => { setPracticeCategory('Nebensatz'); setMode('practice'); }}
                      className="flex items-center justify-center gap-3 p-5 bg-[#2D2926] text-[#FFD700] hover:bg-black transition-all group shadow-md"
                    >
                      <GraduationCap size={24} className="group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-black uppercase tracking-widest">Übungen</span>
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Forms Section Quick Access */}
              <div className="pt-8">
                <button 
                  onClick={() => setMode('learn')}
                  className="inline-flex items-center gap-4 px-10 py-5 bg-white border-2 border-[#8B0000]/20 hover:border-[#8B0000] transition-all text-[#8B0000] font-black uppercase tracking-[0.3em] text-sm shadow-xl group"
                >
                  <Columns size={24} className="group-hover:rotate-90 transition-transform duration-500" /> 
                  Formen-Übersicht (Alle)
                </button>
              </div>
            </motion.div>
          )}

          {mode === 'learn' && (
            <motion.div 
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <div className="text-center space-y-6">
                <div className="flex justify-center gap-4 mb-4">
                  <button 
                    onClick={() => setLearnCategory('Hauptsatz')}
                    className={`px-6 py-2 text-xs font-black uppercase tracking-widest transition-all border-b-4 ${learnCategory === 'Hauptsatz' ? 'border-[#8B0000] text-[#8B0000]' : 'border-transparent text-[#2D2926]/40 hover:text-[#2D2926]'}`}
                  >
                    Hauptsatz
                  </button>
                  <button 
                    onClick={() => setLearnCategory('Nebensatz')}
                    className={`px-6 py-2 text-xs font-black uppercase tracking-widest transition-all border-b-4 ${learnCategory === 'Nebensatz' ? 'border-[#8B0000] text-[#8B0000]' : 'border-transparent text-[#2D2926]/40 hover:text-[#2D2926]'}`}
                  >
                    Nebensatz
                  </button>
                </div>
                <h2 className="text-5xl sm:text-7xl font-black text-[#8B0000] uppercase tracking-tighter font-display">
                  {learnCategory === 'Hauptsatz' ? 'Konjunktiv im Hauptsatz' : 'Konjunktiv im Nebensatz'}
                </h2>
                <div className="w-32 h-1.5 bg-[#8B0000] mx-auto rounded-full" />
              </div>

              <div className="grid lg:grid-cols-12 gap-12">
                {/* Left Column: Rules */}
                <div className="lg:col-span-7 space-y-10">
                  <h3 className="text-3xl font-black flex items-center gap-4 text-[#8B0000] font-display">
                    <Scroll size={32} /> Verwendung & Regeln
                  </h3>
                  
                  <div className="grid gap-6">
                    {(learnCategory === 'Hauptsatz' ? RULES.hauptsatz : RULES.nebensatz).map((r, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white/90 backdrop-blur-sm p-8 border-l-8 border-[#8B0000] shadow-lg relative overflow-hidden group hover:bg-white transition-colors"
                      >
                        <div className="absolute top-0 right-0 p-4 text-[#8B0000]/5 group-hover:text-[#8B0000]/10 transition-colors">
                          {learnCategory === 'Hauptsatz' ? <Sword size={60} /> : <Shield size={60} />}
                        </div>
                        <p className="font-black text-[#8B0000] mb-3 uppercase tracking-tight text-xl font-display">{r.title}</p>
                        <p className="text-base leading-relaxed font-medium text-[#2D2926]/80">{r.rule}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Forms */}
                <div className="lg:col-span-5 space-y-10">
                  <h3 className="text-3xl font-black flex items-center gap-4 text-[#8B0000] font-display">
                    <Columns size={32} /> Bildung der Formen
                  </h3>
                  <div className="space-y-4">
                    {FORMS.map((f, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#8B0000] text-[#FFD700] p-6 shadow-xl space-y-4 border-r-8 border-[#FFD700]/30"
                      >
                        <div className="font-black uppercase text-lg tracking-tighter border-b border-[#FFD700]/20 pb-2">{f.tense}</div>
                        <div className="grid grid-cols-1 gap-2 text-sm font-medium">
                          <div className="flex justify-between"><span>Regelmäßig:</span> <span className="font-black">{f.a || f.all}</span></div>
                          <div className="flex justify-between"><span>esse:</span> <span className="font-black">{f.esse}</span></div>
                          <div className="flex justify-between"><span>velle:</span> <span className="font-black">{f.velle || '-'}</span></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="pt-10">
                    <button 
                      onClick={() => { setPracticeCategory(learnCategory); setMode('practice'); }}
                      className="w-full py-6 bg-[#8B0000] text-[#FFD700] font-black uppercase tracking-[0.4em] hover:bg-[#6B0000] transition-all shadow-2xl flex items-center justify-center gap-4"
                    >
                      <GraduationCap size={28} /> Jetzt Üben
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'practice' && currentExercise && (
            <motion.div 
              key="practice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between bg-white/90 backdrop-blur-sm p-6 border-b-8 border-[#8B0000] shadow-xl">
                <div className="flex items-center gap-6">
                  <div className="text-sm font-black uppercase tracking-[0.2em] text-[#8B0000] font-display">
                    Progressus: {currentExerciseIdx + 1} / {shuffledExercises.length}
                  </div>
                  <div className="w-48 h-3 bg-[#F5F5F0] rounded-full overflow-hidden border border-[#8B0000]/10">
                    <motion.div 
                      className="h-full bg-[#8B0000]"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentExerciseIdx + 1) / shuffledExercises.length) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div className="hidden sm:block">
                    <p className="text-[10px] font-black text-[#2D2926]/40 uppercase tracking-widest">Victoriae</p>
                    <p className="text-3xl font-black text-[#8B0000] font-display leading-none">{score}</p>
                  </div>
                  <div className="w-12 h-12 bg-[#8B0000] rounded-full flex items-center justify-center text-[#FFD700] shadow-lg">
                    <Trophy size={24} />
                  </div>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-sm p-10 sm:p-16 border-x-[12px] border-[#8B0000] shadow-2xl text-center space-y-12 min-h-[550px] flex flex-col justify-center relative overflow-hidden">
                {/* Decorative Background Icons */}
                <div className="absolute -top-10 -left-10 opacity-[0.03] rotate-12"><Scroll size={300} /></div>
                <div className="absolute -bottom-10 -right-10 opacity-[0.03] -rotate-12"><Sword size={300} /></div>
                
                <motion.div
                  key={currentExerciseIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-10 relative z-10"
                >
                  <div className="space-y-4">
                    <motion.span 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-block px-6 py-1.5 bg-[#8B0000] text-[#FFD700] text-xs font-black uppercase tracking-[0.3em] rounded-full shadow-md"
                    >
                      {currentExercise.category}
                    </motion.span>
                    <p className="text-5xl sm:text-7xl font-black text-[#8B0000] leading-[1.1] tracking-tighter italic font-display">
                      {currentExercise.latin}
                    </p>
                  </div>
                  
                  <AnimatePresence>
                    {selectedAnswer && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-2"
                      >
                        <div className="w-16 h-1 bg-[#8B0000]/20 mx-auto rounded-full" />
                        <p className="text-2xl sm:text-3xl font-bold text-[#2D2926]/70 italic font-serif py-4">
                          » {currentExercise.german} «
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-6 relative z-10">
                  {answerOptions.map((type) => {
                    const isCorrect = type === currentExercise.type;
                    const isSelected = selectedAnswer === type;
                    
                    let btnClass = "p-6 border-2 font-black uppercase tracking-widest transition-all text-sm shadow-sm flex items-center justify-center gap-3 ";
                    if (!selectedAnswer) {
                      btnClass += "bg-white border-[#8B0000]/20 text-[#8B0000] hover:border-[#8B0000] hover:bg-[#8B0000] hover:text-[#FFD700] hover:shadow-lg active:scale-95";
                    } else {
                      if (isSelected) {
                        btnClass += isCorrect ? "bg-green-600 border-green-600 text-white shadow-xl scale-105 z-20" : "bg-red-600 border-red-600 text-white shadow-xl scale-105 z-20";
                      } else if (isCorrect) {
                        btnClass += "bg-green-50 border-green-600 text-green-800 opacity-100";
                      } else {
                        btnClass += "bg-white border-[#2D2926]/5 text-[#2D2926]/10 opacity-50";
                      }
                    }

                    return (
                      <button
                        key={type}
                        disabled={!!selectedAnswer}
                        onClick={() => handleAnswer(type)}
                        className={btnClass}
                      >
                        {selectedAnswer && isCorrect && <CheckCircle2 size={20} />}
                        {selectedAnswer && isSelected && !isCorrect && <XCircle size={20} />}
                        {type}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-12 border-t-4 border-[#8B0000]/10 text-left space-y-8 relative z-10"
                    >
                      <div className="bg-[#FDFCF8] border-l-8 border-[#8B0000] p-8 shadow-inner flex gap-6 items-start">
                        <div className="w-12 h-12 bg-[#8B0000]/10 rounded-full flex items-center justify-center text-[#8B0000] shrink-0">
                          <Info size={28} />
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8B0000] font-display">Commentarium Magisterii</p>
                          <p className="text-lg font-medium leading-relaxed text-[#2D2926]/90 italic">
                            {currentExercise.explanation}
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={nextExercise}
                        className="w-full bg-[#8B0000] text-[#FFD700] py-6 font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-[#6B0000] transition-all shadow-2xl text-lg group"
                      >
                        PROXIMUS <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {mode === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-16 py-12"
            >
              <div className="relative inline-block">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 bg-[#FFD700] blur-[80px] opacity-30" 
                />
                <div className="relative inline-flex items-center justify-center w-48 h-48 bg-[#8B0000] border-8 border-[#FFD700] rounded-full text-[#FFD700] shadow-[0_0_50px_rgba(139,0,0,0.5)]">
                  <Trophy size={96} />
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-7xl sm:text-9xl font-black text-[#8B0000] tracking-tighter uppercase font-display">VICTORIA!</h2>
                <p className="text-2xl text-[#2D2926]/70 font-medium italic">Du hast den Test bestanden, Legionär. Rom ist stolz auf dich.</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm p-12 border-y-[12px] border-[#8B0000] max-w-xl mx-auto shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-20" />
                <p className="text-xs font-black text-[#8B0000]/60 uppercase tracking-[0.5em] mb-6 relative z-10">Tua Victoria • Dein Ergebnis</p>
                <p className="text-9xl font-black text-[#8B0000] tracking-tighter relative z-10 font-display">
                  {score} <span className="text-4xl text-[#2D2926]/20">/ {shuffledExercises.length}</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 justify-center pt-8">
                <button 
                  onClick={() => setMode('practice')}
                  className="px-12 py-6 bg-[#8B0000] text-[#FFD700] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-[#6B0000] transition-all shadow-2xl text-lg"
                >
                  <RotateCcw size={24} /> Iterum (Nochmal)
                </button>
                <button 
                  onClick={() => setMode('menu')}
                  className="px-12 py-6 bg-white border-4 border-[#8B0000] text-[#8B0000] font-black uppercase tracking-[0.3em] hover:bg-[#8B0000] hover:text-[#FFD700] transition-all shadow-2xl text-lg"
                >
                  <Home size={24} /> Domus (Hauptmenü)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 border-t-4 border-[#8B0000] bg-white text-center space-y-4">
        <div className="flex justify-center gap-8 text-[#8B0000]/20">
          <Sword size={24} />
          <Shield size={24} />
          <Scroll size={24} />
        </div>
        <p className="text-[10px] font-black text-[#2D2926]/40 uppercase tracking-[0.4em]">
          Magister Coniunctivi • Anno MMXXVI • Roma Aeterna
        </p>
      </footer>
    </div>
  );
}
