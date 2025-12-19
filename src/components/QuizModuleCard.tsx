import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuizModule } from "@/types/quiz";
import { Lock, CheckCircle2, PlayCircle, TrendingUp, Lightbulb, SearchCheck, Banknote, Users, MessageSquare, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

interface QuizModuleCardProps {
  module: QuizModule;
  basePath?: string;
}

const QuizModuleCard = ({ module, basePath = "/quiz" }: QuizModuleCardProps) => {
  const getModuleIcon = () => {
    switch (module.id) {
      case 1: return Lightbulb; // How to Get Startup Ideas
      case 2: return SearchCheck; // How to Get and Evaluate Startup Ideas
      case 3: return Banknote; // Why Isn't My Business Venture Backable?
      case 4: return Users; // Girişimciler İçin Cofounder Seçimi
      case 5: return MessageSquare; // 10 Questions to Discuss with a Potential Co-founder
      case 6: return TrendingUp; // Şirketin Bir Gün 100 Milyon Dolar Eder mi?
      case 13: return Calculator; // Leasing Nedir ve Nasıl Çalışır?
      default: return PlayCircle;
    }
  };

  const isCompleted = module.score !== undefined;

  // Quiz sonuçlarını localStorage'dan al
  const getQuizResults = () => {
    const saved = localStorage.getItem(`quiz_${module.id}`);
    if (saved) {
      const results = JSON.parse(saved);
      return {
        correct: results.correctAnswers || 0,
        total: results.totalQuestions || module.totalQuestions,
        score: results.score || 0
      };
    }
    return null;
  };

  const quizResults = getQuizResults();

  return (
    <Card className={`hover:shadow-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 border-2 hover:border-primary/20 group ${module.isLocked ? 'opacity-60' : ''}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-2 rounded-lg ${isCompleted ? 'bg-green-100 dark:bg-green-900' :
              module.isLocked ? 'bg-gray-100 dark:bg-gray-800' :
                'bg-primary/10'
              }`}>
              {isCompleted ? (
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              ) : module.isLocked ? (
                <Lock className="w-6 h-6 text-gray-400" />
              ) : (
                React.createElement(getModuleIcon(), { className: "w-6 h-6 text-primary" })
              )}
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg leading-tight">{module.title}</CardTitle>
            </div>
          </div>
        </div>
        <CardDescription className="mt-2">{module.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {quizResults ? (
          <div className="space-y-3">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sonuç</span>
                <span className="font-medium">{quizResults.correct}/{quizResults.total}</span>
              </div>
              <div className="relative">
                <Progress
                  value={(quizResults.correct / quizResults.total) * 100}
                  className="h-2"
                />
                <div className="absolute inset-0 flex">
                  <div
                    className="bg-green-500 h-full rounded-l-full"
                    style={{ width: `${(quizResults.correct / quizResults.total) * 100}%` }}
                  />
                  <div
                    className="bg-red-500 h-full rounded-r-full"
                    style={{ width: `${((quizResults.total - quizResults.correct) / quizResults.total) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="text-green-600">✓ Doğru: {quizResults.correct}</span>
                <span className="text-red-600">✗ Yanlış: {quizResults.total - quizResults.correct}</span>
              </div>
            </div>

            {/* Tekrar Çöz Butonu */}
            <Button asChild size="sm" className="w-full">
              <Link to={`/quiz/${module.id}`}>
                Tekrar Çöz
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Progress Bar - Henüz çözülmemiş */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sonuç</span>
                <span className="font-medium">0/{module.totalQuestions}</span>
              </div>
              <div className="relative">
                <Progress
                  value={0}
                  className="h-2"
                />
                <div className="absolute inset-0 flex">
                  <div
                    className="bg-gray-300 h-full rounded-full"
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="text-gray-500">✓ Doğru: 0</span>
                <span className="text-gray-500">✗ Yanlış: 0</span>
              </div>
            </div>

            {/* Başla Butonu */}
            {!module.isLocked ? (
              <Button asChild size="sm" className="w-full">
                <Link to={`${basePath}/${module.id}`}>
                  Başla
                </Link>
              </Button>
            ) : (
              <Button size="sm" disabled className="w-full">
                <Lock className="w-4 h-4 mr-2" />
                Kilitli
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuizModuleCard;

