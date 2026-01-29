import { Sprout, Zap, HelpCircle, BarChart3 } from "lucide-react";
import logo from "@/assets/logo-agrosync.png";

interface SuggestionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

function SuggestionCard({ icon, title, description, onClick }: SuggestionCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-left transition-all duration-200 hover:border-primary hover:shadow-md hover:shadow-primary/5"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
        {icon}
      </div>
      <h3 className="font-medium text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </button>
  );
}

interface ChatWelcomeProps {
  onSuggestionClick: (message: string) => void;
}

export function ChatWelcome({ onSuggestionClick }: ChatWelcomeProps) {
  
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 flex flex-col items-center">
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <img src={logo} alt="AgroSync" className="h-16 w-auto" />
        </div>
        <p className="text-muted-foreground text-center max-w-md">
          Tu asistente inteligente para agricultura. Pregúntame sobre cultivos, 
          técnicas agrícolas, control de plagas y más.
        </p>
      </div>
    </div>
  );
}
