import { useState, useMemo } from "react";
import QUESTIONS from '../questions'
import quizCompleteImg from '../assets/quiz-complete.png'
import Timer from './Timer'
import { useRef, useEffect } from "react";

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState<string[]>([]);

    // Timeout configuration: change this value to adjust question timeout globally
    const TIMEOUT_SECONDS = 3;

    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
    // local selection + feedback state (so we can show correct/incorrect before advancing)
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const feedbackTimeoutRef = useRef<number | null>(null);

    function handleSelectedAnswer(selectedAnswer: string) {
        // show feedback immediately
        if (isAnswered) return; // ignore extra clicks
        setSelectedAnswer(selectedAnswer);
        setIsAnswered(true);

        // commit the answer after a short delay so user sees feedback
        if (feedbackTimeoutRef.current) {
            clearTimeout(feedbackTimeoutRef.current);
        }
        feedbackTimeoutRef.current = window.setTimeout(() => {
            setUserAnswers((prevUserAnswers) => [...prevUserAnswers, selectedAnswer]);
            setSelectedAnswer(null);
            setIsAnswered(false);
            feedbackTimeoutRef.current = null;
        }, 1000);
    }

    // clean up feedback timeout when component unmounts or question changes
    useEffect(() => {
        return () => {
            if (feedbackTimeoutRef.current) {
                clearTimeout(feedbackTimeoutRef.current);
                feedbackTimeoutRef.current = null;
            }
        };
    }, [activeQuestionIndex]);
    
    const shuffledAnswers = useMemo(() => {
        // don't attempt to access QUESTIONS when the quiz is complete
        if (activeQuestionIndex >= QUESTIONS.length) return [] as string[];
        const arr = [...QUESTIONS[activeQuestionIndex].answers];
        return arr.sort(() => Math.random() - 0.5);
    }, [activeQuestionIndex]);

    if (quizIsComplete) {
        const realAnswersCount = userAnswers.filter(a => a !== 'No Answer').length;
        // compute how many answers match the canonical first answer for each question
        const correctCount = userAnswers.reduce((acc, ans, i) => {
            const canonical = QUESTIONS[i]?.answers?.[0];
            if (!canonical) return acc;
            return acc + (ans === canonical ? 1 : 0);
        }, 0);

        return (
            <div className="max-w-2xl mx-auto px-4 py-8 from-blue-600 to-purple-600">
                <div className="flex flex-col items-center gap-15 bg-slate-900/80 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-white/10 text-white">
                    <img src={quizCompleteImg} alt="Quiz Complete" className="w-24 h-24" />
                    <h1 className="text-2xl font-bold">Quiz completed!</h1>
                    <h2 className="text-gray-300 ">You answered {realAnswersCount} of {QUESTIONS.length} question{QUESTIONS.length !== 1 ? 's' : ''}.</h2>
                    <h2 className="text-gray-300">Correct: <span className="font-semibold text-emerald-400">{correctCount}</span> / {QUESTIONS.length}</h2>
                    <div className="pt-2">
                        <button
                            onClick={() => setUserAnswers([])}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white shadow"
                        >
                            Restart Quiz
                        </button>
                    </div>
                </div>
            </div>
        );
    }
    

    return (
        <div className="max-w-4xl mx-auto px-8 py-10 ">
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-white/10 text-white">
                <div className="mb-4">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-300">Question {activeQuestionIndex + 1} / {QUESTIONS.length}</div>
                    
                        <div className="text-xs text-gray-400 px-2 py-1 bg-white/5 rounded">Easy</div>
                    </div>
                    <Timer
                        durationSeconds={TIMEOUT_SECONDS}
                        resetKey={activeQuestionIndex}
                        onExpire={() => {
                            // if already answered, ignore
                            if (isAnswered || quizIsComplete) return;
                            // show feedback (no selected answer) then commit 'No Answer'
                            setIsAnswered(true);
                            if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
                            feedbackTimeoutRef.current = window.setTimeout(() => {
                                setUserAnswers((prev) => [...prev, 'No Answer']);
                                setIsAnswered(false);
                                feedbackTimeoutRef.current = null;
                            }, 1000);
                        }}
                        className="mt-2"
                    />
                </div>

                <h2 className="text-2xl font-bold text-white mb-4 leading-snug">{QUESTIONS[activeQuestionIndex].text}</h2>

                <div className="h-px bg-white/5 my-4" />

                <ul className="space-y-3">
                    {shuffledAnswers.map((answer) => {
                        const canonical = QUESTIONS[activeQuestionIndex].answers[0];
                        const isCorrect = answer === canonical; // compare to canonical first answer
                        const isSelected = selectedAnswer === answer;

                        let base = 'w-full text-left px-4 py-3 rounded-lg transition-all ring-0 active:scale-[0.997]';
                        let bg = 'bg-white/5 hover:bg-white/10 text-white';
                        let disabled = '';

                        if (isAnswered) {
                            disabled = 'pointer-events-none opacity-90';
                            if (isSelected) {
                                bg = isCorrect ? 'bg-emerald-600' : 'bg-rose-600';
                            } else if (isCorrect) {
                                // highlight correct answer even if not selected
                                bg = 'bg-emerald-500/80';
                            } else {
                                bg = 'bg-white/5 text-white';
                            }
                        }

                        return (
                            <li key={answer}>
                                <button
                                    onClick={() => handleSelectedAnswer(answer)}
                                    className={`${base} ${bg} ${disabled}`}
                                >
                                    {answer}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}