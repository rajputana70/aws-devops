'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getQuizById } from '@/lib/quiz-data';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface QuizState {
  currentQuestion: number;
  answers: (number | null)[];
  submitted: boolean;
  score: number;
}

export default function QuizPage({ params }: { params: { quizId: string } }) {
  const quiz = getQuizById(params.quizId);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: Array(quiz?.questions.length || 0).fill(null),
    submitted: false,
    score: 0,
  });
  const [timeLeft, setTimeLeft] = useState((quiz?.timeLimit || 30) * 60);

  useEffect(() => {
    if (!quiz?.timeLimit || quizState.submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, quizState.submitted]);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Quiz not found</p>
      </div>
    );
  }

  const currentQuestion = quiz.questions[quizState.currentQuestion];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleSelectAnswer = (optionIndex: number) => {
    if (quizState.submitted) return;
    const newAnswers = [...quizState.answers];
    newAnswers[quizState.currentQuestion] = optionIndex;
    setQuizState({ ...quizState, answers: newAnswers });
  };

  const handleNext = () => {
    if (quizState.currentQuestion < quiz.questions.length - 1) {
      setQuizState({ ...quizState, currentQuestion: quizState.currentQuestion + 1 });
    }
  };

  const handlePrev = () => {
    if (quizState.currentQuestion > 0) {
      setQuizState({ ...quizState, currentQuestion: quizState.currentQuestion - 1 });
    }
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizState.answers.forEach((answer, index) => {
      if (answer === quiz.questions[index].correctAnswer) {
        score++;
      }
    });
    const percentage = (score / quiz.questions.length) * 100;
    setQuizState({
      ...quizState,
      submitted: true,
      score: percentage,
    });
  };

  if (quizState.submitted) {
    const correctAnswers = quizState.answers.filter(
      (answer, index) => answer === quiz.questions[index].correctAnswer
    ).length;
    const passed = quizState.score >= quiz.passingScore;

    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 text-center"
        >
          {passed ? (
            <div className="text-green-500 text-6xl mb-4">✓</div>
          ) : (
            <div className="text-red-500 text-6xl mb-4">✗</div>
          )}

          <h2 className="text-3xl font-bold mb-2">{passed ? 'Passed!' : 'Need More Practice'}</h2>

          <div className="bg-background/50 rounded-lg p-6 mb-6">
            <div className="text-5xl font-bold text-primary mb-2">{Math.round(quizState.score)}%</div>
            <p className="text-muted-foreground">
              You got {correctAnswers} out of {quiz.questions.length} questions correct
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Passing Score: {quiz.passingScore}%
            </p>
          </div>

          {/* Answer Review */}
          <div className="text-left mb-6">
            <h3 className="text-lg font-semibold mb-4">Review Your Answers</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {quiz.questions.map((question, index) => {
                const isCorrect = quizState.answers[index] === question.correctAnswer;
                return (
                  <div key={index} className="bg-background/50 rounded-lg p-3 border border-border">
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{question.question}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Your answer: {question.options[quizState.answers[index] || 0]}
                        </p>
                        {!isCorrect && (
                          <p className="text-xs text-green-400 mt-1">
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

          <div className="flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-card transition-colors"
            >
              Retake Quiz
            </button>
            <Link
              href="/dashboard"
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors text-center"
            >
              Back to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header with Timer */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8 bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4"
        >
          <div>
            <h1 className="text-2xl font-bold">{quiz.title}</h1>
            <p className="text-sm text-muted-foreground">
              Question {quizState.currentQuestion + 1} of {quiz.questions.length}
            </p>
          </div>
          <div className={`flex items-center gap-2 text-lg font-semibold ${timeLeft < 60 ? 'text-red-500' : ''}`}>
            <Clock size={20} />
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex gap-2 flex-wrap">
            {quiz.questions.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                onClick={() => setQuizState({ ...quizState, currentQuestion: index })}
                className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                  index === quizState.currentQuestion
                    ? 'bg-primary text-white'
                    : quizState.answers[index] !== null
                      ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                      : 'bg-card hover:bg-card/80 border border-border'
                }`}
              >
                {index + 1}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          key={quizState.currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>

          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ x: 4 }}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                  quizState.answers[quizState.currentQuestion] === index
                    ? 'bg-primary/20 border-primary text-foreground'
                    : 'bg-background/50 border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      quizState.answers[quizState.currentQuestion] === index
                        ? 'bg-primary border-primary'
                        : 'border-border'
                    }`}
                  >
                    {quizState.answers[quizState.currentQuestion] === index && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={handlePrev}
              disabled={quizState.currentQuestion === 0}
              className="px-4 py-2 border border-border rounded-lg hover:bg-card disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            {quizState.currentQuestion === quiz.questions.length - 1 ? (
              <button
                onClick={handleSubmitQuiz}
                className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors"
              >
                Next
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
