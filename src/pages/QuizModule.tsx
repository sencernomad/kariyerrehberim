import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { QUIZ_MODULES } from "@/data/quizModules";
import { DIGITAL_QUIZ_MODULES } from "@/data/digitalQuizModules";
import QuizQuestion from "@/components/QuizQuestion";
import QuizResult from "@/components/QuizResult";

interface UserAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

const QuizModule = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [showResult, setShowResult] = useState(false);

  const module = QUIZ_MODULES.find(m => m.id === Number(moduleId)) ||
    DIGITAL_QUIZ_MODULES.find(m => m.id === Number(moduleId));

  // Dijital quiz mi olduğunu kontrol et
  const isDigitalQuiz = DIGITAL_QUIZ_MODULES.some(m => m.id === Number(moduleId));
  const backToPath = isDigitalQuiz ? "/dijital-kopru/quiz" : "/quiz";

  useEffect(() => {
    if (!module) {
      navigate(backToPath);
    }
  }, [module, navigate, backToPath]);

  if (!module) return null;

  const currentQuestion = module.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / module.totalQuestions) * 100;

  const handleAnswer = (selectedAnswer: number, isCorrect: boolean) => {
    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect
    };

    setUserAnswers(prev => [...prev, answer]);

    // Son soru mu?
    if (currentQuestionIndex === module.questions.length - 1) {
      // Sonuç ekranını göster
      setShowResult(true);
      saveResults([...userAnswers, answer]);
    } else {
      // Sonraki soruya geç
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const saveResults = (answers: UserAnswer[]) => {
    const correctAnswers = answers.filter(a => a.isCorrect).length;
    const score = Math.round((correctAnswers / module.totalQuestions) * 100);

    // LocalStorage'a kaydet
    const progress = {
      moduleId: module.id,
      score,
      correctAnswers,
      totalQuestions: module.totalQuestions,
      completedAt: new Date().toISOString(),
      answers
    };

    localStorage.setItem(`quiz_${module.id}`, JSON.stringify(progress));

    // Bir sonraki modülü aç (eğer %70+ puan aldıysa)
    if (score >= 70 && module.id < QUIZ_MODULES.length) {
      const nextModuleId = module.id + 1;
      localStorage.setItem(`module_${nextModuleId}_unlocked`, 'true');
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setShowResult(false);
  };

  if (module.questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <div className="container max-w-4xl mx-auto py-12 px-4">
          <Button
            variant="ghost"
            onClick={() => navigate(backToPath)}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quiz'lere Dön
          </Button>

          <div className="bg-card rounded-lg p-8 border shadow-sm text-center">
            <h1 className="text-2xl font-bold mb-4">{module.title}</h1>
            <p className="text-muted-foreground mb-6">
              Bu modül için sorular henüz eklenmedi. 🚧
            </p>
            <p className="text-sm text-muted-foreground">
              Kaynaklardaki içerikleri inceleyin, sorular yakında eklenecek.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container max-w-4xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(backToPath)}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quiz'lere Dön
          </Button>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold">{module.title}</h1>
            <p className="text-muted-foreground">{module.description}</p>
          </div>
        </div>

        {/* Progress Bar */}
        {!showResult && (
          <div className="mb-8">
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Quiz Content */}
        {showResult ? (
          <QuizResult
            score={Math.round((userAnswers.filter(a => a.isCorrect).length / module.totalQuestions) * 100)}
            totalQuestions={module.totalQuestions}
            correctAnswers={userAnswers.filter(a => a.isCorrect).length}
            moduleTitle={module.title}
            onRetry={handleRetry}
            backToPath={backToPath}
          />
        ) : (
          <QuizQuestion
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={module.totalQuestions}
            question={currentQuestion.text}
            options={currentQuestion.options}
            correctAnswer={currentQuestion.correctAnswer}
            explanation={currentQuestion.explanation}
            onAnswer={handleAnswer}
          />
        )}
      </div>
    </div>
  );
};

export default QuizModule;

