import { useState, useEffect } from "react";
import { QUIZ_MODULES } from "@/data/quizModules";
import QuizModuleCard from "@/components/QuizModuleCard";
import { Progress } from "@/components/ui/progress";
import { Brain, Trophy } from "lucide-react";

const QuizHome = () => {
  const [modules] = useState(QUIZ_MODULES);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Toplam doğru soru sayısını hesapla
    const totalCorrectAnswers = modules.reduce((total, module) => {
      if (module.score !== undefined) {
        return total + module.score;
      }
      return total;
    }, 0);
    
    const totalQuestions = 30; // 6 modül × 5 soru = 30 soru
    const progressPercentage = (totalCorrectAnswers / totalQuestions) * 100;
    setProgress(progressPercentage);
  }, [modules]);

  const completedCount = modules.filter(m => m.score !== undefined).length;
  const totalCorrectAnswers = modules.reduce((total, module) => {
    if (module.score !== undefined) {
      return total + module.score;
    }
    return total;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container max-w-6xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold">Startup Quiz'leri</h1>
          </div>
        </div>

        {/* Progress */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-card rounded-lg p-6 border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <h3 className="font-semibold">Genel İlerleme</h3>
              </div>
              <span className="text-sm text-muted-foreground">
                {totalCorrectAnswers}/30 Doğru Soru
              </span>
            </div>
            <Progress value={progress} className="h-3 bg-gray-200 transition-all duration-500 ease-out" />
            <p className="text-sm text-muted-foreground mt-2 text-center">
              %{Math.round(progress)} tamamlandı ({totalCorrectAnswers}/30)
            </p>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {modules.map(module => (
            <QuizModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizHome;

