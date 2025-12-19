import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

const ChatBubble = ({ role, content, timestamp }: ChatBubbleProps) => {
  const [copied, setCopied] = useState(false);
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Kopyalama başarısız:', err);
    }
  };

  const isUser = role === "user";
  
  return (
    <div className={cn(
      "flex gap-3 mb-6 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500",
      isUser ? "ml-auto flex-row-reverse" : "mr-auto"
    )}>
      {/* Avatar */}
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110",
        isUser ? "bg-primary text-primary-foreground" : "hero-gradient text-white"
      )}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>
      
      {/* Message */}
      <div className={cn(
        "flex flex-col gap-2 max-w-[85%] lg:max-w-[75%]",
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "rounded-2xl px-4 py-3 relative group",
          isUser 
            ? "bg-primary text-primary-foreground ml-2" 
            : "bg-card border shadow-sm mr-2"
        )}>
          <div className={cn(
            "text-sm leading-relaxed prose prose-sm max-w-none",
            isUser ? "prose-invert" : "dark:prose-invert",
            "prose-p:my-3 prose-li:my-1 prose-ul:my-4 prose-strong:font-semibold prose-ul:list-disc prose-ul:pl-5"
          )}>
            {isUser ? (
              <div className="whitespace-pre-wrap break-words">{content}</div>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content}
              </ReactMarkdown>
            )}
          </div>
          
          {/* Copy button - sadece asistan mesajları için */}
          {!isUser && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 bg-background border shadow-sm"
              onClick={copyToClipboard}
            >
              {copied ? (
                <Check className="w-3 h-3 text-secondary" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </Button>
          )}
        </div>
        
        {timestamp && (
          <span className="text-xs text-muted-foreground px-2">
            {timestamp.toLocaleTimeString('tr-TR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;