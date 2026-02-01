"use client";

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Trophy, RotateCcw, ChevronRight, CheckCircle2, XCircle, Lightbulb, Music, Sparkles } from 'lucide-react';
import { rcmGrade8Questions, type QuizQuestion } from './quiz-data';
import { getIllustration } from './illustrations';

type QuizState = 'intro' | 'quiz' | 'result';

interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

export default function TheoryQuizPage() {
  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);

  // Shuffle questions on start
  const startQuiz = useCallback(() => {
    const shuffled = [...rcmGrade8Questions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedOption(null);
    setShowExplanation(false);
  }, []);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (showExplanation) return;
    setSelectedOption(optionIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    setUserAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      selectedAnswer: selectedOption,
      isCorrect
    }]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizState('result');
    }
  };

  const score = useMemo(() => {
    return userAnswers.filter(a => a.isCorrect).length;
  }, [userAnswers]);

  const percentage = useMemo(() => {
    return Math.round((score / shuffledQuestions.length) * 100);
  }, [score, shuffledQuestions.length]);

  const getGrade = (pct: number) => {
    if (pct >= 90) return { grade: 'A+', message: 'Outstanding! You\'re a theory master!', color: 'text-emerald-500' };
    if (pct >= 80) return { grade: 'A', message: 'Excellent work! Nearly perfect!', color: 'text-green-500' };
    if (pct >= 70) return { grade: 'B', message: 'Great job! Keep practicing!', color: 'text-blue-500' };
    if (pct >= 60) return { grade: 'C', message: 'Good effort! Review the concepts.', color: 'text-yellow-500' };
    return { grade: 'Needs Work', message: 'Keep studying! You\'ll get there!', color: 'text-orange-500' };
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      intervals: 'bg-blue-100 text-blue-700',
      chords: 'bg-emerald-100 text-emerald-700',
      cadences: 'bg-purple-100 text-purple-700',
      form: 'bg-amber-100 text-amber-700',
      harmony: 'bg-rose-100 text-rose-700',
      history: 'bg-indigo-100 text-indigo-700',
      transposition: 'bg-cyan-100 text-cyan-700',
      scales: 'bg-orange-100 text-orange-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      medium: 'bg-green-100 text-green-700',
      hard: 'bg-yellow-100 text-yellow-700',
      expert: 'bg-red-100 text-red-700',
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          {quizState === 'quiz' && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="font-medium text-indigo-600">{currentQuestionIndex + 1}</span>
              <span>/</span>
              <span>{shuffledQuestions.length}</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Intro Screen */}
          {quizState === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-12"
            >
              <motion.div
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl mb-8"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Music className="w-12 h-12 text-white" />
              </motion.div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                RCM Grade 8 Music Theory
              </h1>
              <p className="text-xl text-gray-600 mb-2">Practice Quiz</p>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Challenge yourself with 20 questions covering harmony, form, intervals, cadences, and music history.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-10">
                {['Harmony', 'Cadences', 'Form', 'Intervals', 'History'].map((topic, i) => (
                  <motion.span
                    key={topic}
                    className="px-4 py-2 rounded-full bg-white shadow-md text-sm font-medium text-gray-700"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    {topic}
                  </motion.span>
                ))}
              </div>

              <motion.button
                onClick={startQuiz}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-5 h-5" />
                Start Quiz
                <ChevronRight className="w-5 h-5" />
              </motion.button>

              <p className="mt-6 text-sm text-gray-400">
                20 questions • Multiple choice • Detailed explanations
              </p>
            </motion.div>
          )}

          {/* Quiz Screen */}
          {quizState === 'quiz' && currentQuestion && (
            <motion.div
              key={`question-${currentQuestionIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="py-6"
            >
              {/* Progress bar */}
              <div className="mb-8">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / shuffledQuestions.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                {/* Question Header */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(currentQuestion.category)}`}>
                        {currentQuestion.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}>
                        {currentQuestion.difficulty}
                      </span>
                    </div>
                    <span className="text-white/80 text-sm font-medium">
                      Q{currentQuestionIndex + 1}
                    </span>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-white/20 rounded-2xl p-3 backdrop-blur">
                      {getIllustration(currentQuestion.illustration)}
                    </div>
                    <h2 className="text-xl font-semibold text-white leading-relaxed">
                      {currentQuestion.question}
                    </h2>
                  </div>
                </div>

                {/* Options */}
                <div className="p-6 space-y-3">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = index === currentQuestion.correctAnswer;
                    const showResult = showExplanation;

                    let optionStyle = 'bg-gray-50 hover:bg-indigo-50 border-gray-200 hover:border-indigo-300';
                    if (showResult) {
                      if (isCorrect) {
                        optionStyle = 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200';
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'bg-red-50 border-red-500 ring-2 ring-red-200';
                      } else {
                        optionStyle = 'bg-gray-50 border-gray-200 opacity-50';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-200';
                    }

                    return (
                      <motion.button
                        key={index}
                        onClick={() => handleSelectOption(index)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all ${optionStyle}`}
                        whileHover={!showExplanation ? { scale: 1.01 } : {}}
                        whileTap={!showExplanation ? { scale: 0.99 } : {}}
                        disabled={showExplanation}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            showResult && isCorrect ? 'bg-emerald-500 text-white' :
                            showResult && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                            isSelected ? 'bg-indigo-500 text-white' :
                            'bg-gray-200 text-gray-600'
                          }`}>
                            {showResult && isCorrect ? <CheckCircle2 className="w-5 h-5" /> :
                             showResult && isSelected && !isCorrect ? <XCircle className="w-5 h-5" /> :
                             String.fromCharCode(65 + index)}
                          </span>
                          <span className="text-gray-800 font-medium">{option}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-100"
                    >
                      <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                            <Lightbulb className="w-5 h-5 text-amber-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-amber-800 mb-2">Explanation</h4>
                            <p className="text-amber-900/80 leading-relaxed">
                              {currentQuestion.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="p-6 bg-gray-50 border-t border-gray-100">
                  {!showExplanation ? (
                    <motion.button
                      onClick={handleSubmitAnswer}
                      disabled={selectedOption === null}
                      className={`w-full py-4 rounded-xl font-semibold text-white transition-all ${
                        selectedOption === null
                          ? 'bg-gray-300 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg'
                      }`}
                      whileHover={selectedOption !== null ? { scale: 1.02 } : {}}
                      whileTap={selectedOption !== null ? { scale: 0.98 } : {}}
                    >
                      Check Answer
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={handleNextQuestion}
                      className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg transition-all"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {currentQuestionIndex < shuffledQuestions.length - 1 ? (
                        <span className="flex items-center justify-center gap-2">
                          Next Question <ChevronRight className="w-5 h-5" />
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          See Results <Trophy className="w-5 h-5" />
                        </span>
                      )}
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Results Screen */}
          {quizState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12"
            >
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-center">
                  <motion.div
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur mb-4"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <Trophy className="w-10 h-10 text-yellow-300" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
                  <p className="text-white/80">Here&apos;s how you did</p>
                </div>

                {/* Score */}
                <div className="p-8 text-center">
                  <motion.div
                    className={`text-7xl font-bold mb-2 ${getGrade(percentage).color}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                  >
                    {percentage}%
                  </motion.div>
                  <p className="text-gray-600 mb-4">
                    {score} out of {shuffledQuestions.length} correct
                  </p>
                  <div className={`inline-block px-6 py-2 rounded-full text-lg font-semibold ${getGrade(percentage).color} bg-opacity-10`}
                    style={{ backgroundColor: 'currentColor', color: 'white' }}>
                    {getGrade(percentage).grade}
                  </div>
                  <p className="mt-4 text-gray-600">{getGrade(percentage).message}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 px-8 pb-8">
                  <div className="bg-emerald-50 rounded-2xl p-4 text-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-emerald-600">{score}</div>
                    <div className="text-sm text-emerald-600/70">Correct</div>
                  </div>
                  <div className="bg-red-50 rounded-2xl p-4 text-center">
                    <XCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-red-600">{shuffledQuestions.length - score}</div>
                    <div className="text-sm text-red-600/70">Incorrect</div>
                  </div>
                  <div className="bg-indigo-50 rounded-2xl p-4 text-center">
                    <Lightbulb className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-indigo-600">{shuffledQuestions.length}</div>
                    <div className="text-sm text-indigo-600/70">Total</div>
                  </div>
                </div>

                {/* Review Answers */}
                <div className="border-t border-gray-100 p-8">
                  <h3 className="font-semibold text-gray-800 mb-4">Review Your Answers</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {userAnswers.map((answer, index) => {
                      const question = shuffledQuestions.find(q => q.id === answer.questionId);
                      if (!question) return null;
                      return (
                        <div
                          key={index}
                          className={`p-3 rounded-xl ${answer.isCorrect ? 'bg-emerald-50' : 'bg-red-50'}`}
                        >
                          <div className="flex items-center gap-3">
                            {answer.isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-800 truncate">{question.question}</p>
                              {!answer.isCorrect && (
                                <p className="text-xs text-emerald-600 mt-1">
                                  Correct: {question.options[question.correctAnswer]}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-8 pt-0">
                  <motion.button
                    onClick={startQuiz}
                    className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <RotateCcw className="w-5 h-5" />
                    Try Again
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
