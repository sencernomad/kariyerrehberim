import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  onAnswer: (selectedAnswer: number, isCorrect: boolean) => void;
}

const QuizQuestion = ({
  questionNumber,
  totalQuestions,
  question,
  options,
  correctAnswer,
  explanation,
  onAnswer
}: QuizQuestionProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Her yeni soru için state'i reset et
  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
  }, [questionNumber]);

  const handleSelectAnswer = (index: number) => {
    if (showResult) return; // Cevap verildiyse tekrar seçim yapma
    
    setSelectedAnswer(index);
    setShowResult(true);
  };

  const handleNext = () => {
    const isCorrect = selectedAnswer === correctAnswer;
    onAnswer(selectedAnswer!, isCorrect);
  };

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return "hover:border-primary hover:bg-primary/5";
    }

    // Doğru cevap her zaman yeşil
    if (index === correctAnswer) {
      return "border-green-500 bg-green-50 dark:bg-green-950 text-green-900 dark:text-green-100";
    }

    // Yanlış seçilen cevap kırmızı
    if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
      return "border-red-500 bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100";
    }

    return "opacity-50";
  };

  const getOptionIcon = (index: number) => {
    if (!showResult) return null;

    if (index === correctAnswer) {
      return <Check className="w-5 h-5 text-green-600" />;
    }

    if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
      return <X className="w-5 h-5 text-red-600" />;
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Soru Numarası */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Soru {questionNumber}/{totalQuestions}</span>
        <span>{Math.round((questionNumber / totalQuestions) * 100)}%</span>
      </div>

      {/* Soru */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-6">{question}</h3>

          {/* Seçenekler */}
          <div className="space-y-3">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                disabled={showResult}
                className={cn(
                  "w-full text-left p-4 rounded-lg border-2 transition-all flex items-center justify-between gap-3",
                  getOptionStyle(index),
                  !showResult && "cursor-pointer"
                )}
              >
                <span className="flex-1">{option}</span>
                {getOptionIcon(index)}
              </button>
            ))}
          </div>

          {/* Açıklama */}
          {showResult && explanation && (
            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">💡 Açıklama:</p>
              <p className="text-sm text-muted-foreground">{explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sonraki Soru Butonu */}
      {showResult && (
        <Button 
          onClick={handleNext} 
          className="w-full"
          size="lg"
        >
          {questionNumber === totalQuestions ? 'Sonuçları Gör' : 'Sonraki Soru'}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      )}
    </div>
  );
};

export default QuizQuestion;

