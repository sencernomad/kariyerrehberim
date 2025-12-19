import { Bot } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const LoadingMessage = () => {
  return (
    <div className="flex gap-3 mb-6 max-w-4xl mr-auto">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full hero-gradient flex items-center justify-center text-white">
        <Bot className="w-4 h-4" />
      </div>
      
      {/* Loading message */}
      <div className="flex flex-col gap-2 max-w-[80%]">
        <div className="rounded-2xl px-4 py-3 bg-card border shadow-sm mr-2">
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        
        <span className="text-xs text-muted-foreground px-2 animate-pulse">
          Düşünüyor...
        </span>
      </div>
    </div>
  );
};

export default LoadingMessage;