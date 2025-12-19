import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, RotateCcw, ArrowLeft, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

interface QuizResultProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  moduleTitle: string;
  onRetry: () => void;
  backToPath?: string;
}

const QuizResult = ({
  score,
  totalQuestions,
  correctAnswers,
  moduleTitle,
  onRetry,
  backToPath = "/quiz"
}: QuizResultProps) => {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { emoji: "🎉", text: "Mükemmel!", color: "text-green-600" };
    if (percentage >= 70) return { emoji: "🎯", text: "Harika!", color: "text-blue-600" };
    if (percentage >= 50) return { emoji: "👍", text: "İyi!", color: "text-yellow-600" };
    return { emoji: "💪", text: "Tekrar dene!", color: "text-orange-600" };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Başarı Kartı */}
      <Card className="text-center">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Quiz Tamamlandı!</CardTitle>
          <p className="text-muted-foreground mt-2">{moduleTitle}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Skor */}
          <div>
            <div className="text-6xl font-bold mb-2">{percentage}%</div>
            <p className={`text-2xl font-semibold ${performance.color}`}>
              {performance.emoji} {performance.text}
            </p>
          </div>

          {/* Detaylar */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div>
              <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
              <div className="text-sm text-muted-foreground">Doğru</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{totalQuestions - correctAnswers}</div>
              <div className="text-sm text-muted-foreground">Yanlış</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{score}</div>
              <div className="text-sm text-muted-foreground">Puan</div>
            </div>
          </div>

          {/* İlerleme Mesajı */}
          {percentage >= 70 && (
            <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Tebrikler! Bir sonraki modül açıldı.</span>
              </div>
            </div>
          )}

          {/* Aksiyonlar */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button variant="outline" onClick={onRetry} className="flex-1">
              <RotateCcw className="w-4 h-4 mr-2" />
              Tekrar Çöz
            </Button>
            <Button asChild className="flex-1">
              <Link to={backToPath}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Quiz'lere Dön
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizResult;

