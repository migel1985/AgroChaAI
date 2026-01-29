import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  content: string;
  role: "user" | "assistant";
  isLoading?: boolean;
}

export function ChatMessage({ content, role, isLoading }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={cn(
      "group flex gap-4 py-4 px-2 md:px-4 w-full",  // ← w-full
      isUser 
        ? "justify-end"  // ← Usuario a la DERECHA
        : "justify-start" // ← Asistente a la IZQUIERDA
    )}>
      {!isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sidebar text-sidebar-foreground order-first">
          <Bot className="h-5 w-5" />
        </div>
      )}
      
      <div className={cn(
        "flex flex-col gap-1 max-w-[85vw] md:max-w-[60%] lg:max-w-[50%]",  // ← RESPONSIVE
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "inline-flex items-center gap-1 rounded-2xl px-4 py-2 text-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-sm shadow-lg"
            : "bg-card border border-border/50 rounded-bl-sm shadow-sm"
        )}>
          {isLoading ? (
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          ) : (
            <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
          )}
        </div>
        
        {!isUser && (
          <p className="text-xs text-muted-foreground">AgroSync AI</p>
        )}
      </div>
      
      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground order-last">
          <User className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}
