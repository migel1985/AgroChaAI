import { useState, useEffect } from "react";
import { Plus, MessageSquare, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from "@/components/ui/dialog";
import logo from "@/assets/logo-agrosync.png";

interface Conversation {
  id: string;
  title: string;
  timestamp: string;
  firebase_uid_user: string;
}

interface ChatSidebarProps {
  firebaseUidUser: string;
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: (conversationId: string) => void;
  onDeleteConversation: (id: string) => void;
  onClose?: () => void;
}

export function ChatSidebar({
  firebaseUidUser,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onClose,
}: ChatSidebarProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Modal state
  const [isNewConversationOpen, setIsNewConversationOpen] = useState(false);
  const [newConversationTitle, setNewConversationTitle] = useState("");

  const fetchConversations = async () => {
    if (!firebaseUidUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://nonbotanical-stacy-uncriminally.ngrok-free.dev/agrosync-api/chat/conversations?firebase_uid_user=${firebaseUidUser}`,
        {
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "69420" // Esto es lo que rompe el bloqueo
          }
        }
      );
      
      if (!response.ok) {
        throw new Error("Error al cargar conversaciones");
      }
      
      const data = await response.json();
      setConversations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [firebaseUidUser]);

  const handleNewConversation = () => {
    setIsNewConversationOpen(true);
  };

  const handleCreateConversation = async () => {
    if (!newConversationTitle.trim()) return;
    
    try {
      const response = await fetch("https://nonbotanical-stacy-uncriminally.ngrok-free.dev/agrosync-api/chat/new_conversation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420" // Esto es lo que rompe el bloqueo
       },
        body: JSON.stringify({
          firebase_uid_user: firebaseUidUser,
          titulo: newConversationTitle
        })
      });
      
      if (!response.ok) throw new Error("Error al crear conversación");

      const newConv = await response.json();
      onNewConversation(newConv.id);
      setIsNewConversationOpen(false);
      setNewConversationTitle("");
      fetchConversations();
    } catch (err) {
      console.error("Error creating conversation:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full w-64 flex-col bg-sidebar">
        <div className="p-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sidebar-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex h-full flex-col bg-sidebar">
        {/* Header con botón cerrar */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <img src={logo} alt="AgroSync" className="h-8 w-auto" />
            <span className="font-semibold text-sidebar-foreground">Conversaciones</span>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 p-0 md:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="p-3">
            <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-md p-3 text-xs">
              {error}
              <Button
                variant="ghost"
                size="sm"
                className="h-4 px-1 ml-2"
                onClick={fetchConversations}
              >
                Reintentar
              </Button>
            </div>
          </div>
        )}

        {/* New Chat Button */}
        <div className="p-3">
          <Button
            onClick={handleNewConversation}
            className="w-full justify-start gap-2 bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition-all duration-200"
            disabled={loading}
          >
            <Plus className="h-4 w-4" />
            Nueva conversación
          </Button>
        </div>

        {/* Conversations List */}
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1 pb-4">
            {conversations.length === 0 ? (
              <div className="text-center py-8 text-sidebar-foreground/50 text-sm">
                No hay conversaciones
              </div>
            ) : (
              conversations.map((conversation) => (
                <div className={`group flex items-center gap-2 min-w-0 rounded-lg px-3 py-2 text-sm cursor-pointer transition-all duration-200 ${
                  activeConversationId === conversation.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`} onClick={() => onSelectConversation(conversation.id)}>
                  <MessageSquare className="h-4 w-4 shrink-0 opacity-70" />
                  <span 
                    className="min-w-0 flex-1 max-w-[140px] md:max-w-[160px] truncate" 
                    title={conversation.title}
                  >
                    {conversation.title}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteConversation(conversation.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 hover:text-destructive transition-opacity duration-200 p-1"
                    title="Eliminar conversación"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <p className="text-xs text-sidebar-foreground/60 text-center">
            AgroSync AI Assistant
          </p>
        </div>
      </div>

      {/* Modal Nueva Conversación - DENTRO DEL FRAGMENT */}
      <Dialog open={isNewConversationOpen} onOpenChange={setIsNewConversationOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Nueva Conversación</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              value={newConversationTitle}
              onChange={(e) => setNewConversationTitle(e.target.value)}
              placeholder="Escribe un título para tu conversación (ej: 'Configuración LangChain')"
              maxLength={100}
            />
            <p className="text-xs text-muted-foreground">
              {newConversationTitle.length}/100 caracteres
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsNewConversationOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleCreateConversation}
              disabled={!newConversationTitle.trim()}
            >
              Crear
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
