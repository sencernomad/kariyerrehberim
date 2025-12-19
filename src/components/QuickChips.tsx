import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface QuickChipsProps {
  onSelectChip: (message: string) => void;
  disabled?: boolean;
  questions?: string[];
  title?: string;
}

const QuickChips = ({ 
  onSelectChip, 
  disabled = false, 
  questions,
  title = "Popüler sorular" 
}: QuickChipsProps) => {
  const defaultQuestions = [
    "CV'mi nasıl güçlendirebilirim?",
    "Yurtdışı staj bulmanın yolu nedir?", 
    "Veri bilimine geçiş için yol haritası",
    "LinkedIn profilim için hızlı ipuçları",
    "Erasmus başvurusu nasıl yapılır?",
    "İlk iş görüşmesine nasıl hazırlanmalıyım?"
  ];

  const displayQuestions = questions || defaultQuestions;

  return (
    <div className="space-y-3 py-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
        <Sparkles className="w-4 h-4" />
        <span>{title}</span>
      </div>
      
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {displayQuestions.map((question, index) => (
          <Button
            key={index}
            variant="outline"
            onClick={() => onSelectChip(question)}
            disabled={disabled}
            className="justify-start text-left h-auto py-2.5 px-3 whitespace-normal text-sm hover:border-primary hover:bg-primary/5 transition-all"
          >
            {question}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickChips;