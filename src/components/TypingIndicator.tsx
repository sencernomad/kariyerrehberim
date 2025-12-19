import { Bot } from "lucide-react";

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 mb-6 max-w-4xl mr-auto">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full hero-gradient flex items-center justify-center text-white">
        <Bot className="w-4 h-4" />
      </div>
      
      {/* Typing animation */}
      <div className="flex flex-col gap-2">
        <div className="rounded-2xl px-4 py-3 bg-card border shadow-sm">
          <div className="flex gap-1 items-center">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;


