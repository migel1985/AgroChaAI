import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { ChatWelcome } from "@/components/chat/ChatWelcome";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useChatMessages } from "@/hooks/useChatMessages"; // ← NUEVO



const Index = () => {
  
  const [sidebarOpen, setSidebarOpen] = useState(false); // ← CERRADO móvil
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  
  const [firebaseUidUser, setFirebaseUidUser] = useState<string | null>(null);

  // ← SCROLL REF
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ← SCROLL AUTOMÁTICO
  const scrollToBottom = () => {
    const scrollArea = messagesEndRef.current;
    if (!scrollArea) return;
    
    // Solo scroll si está cerca del final (50px tolerancia)
    const { scrollTop, scrollHeight, clientHeight } = scrollArea.parentElement.parentElement;
    if (scrollHeight - scrollTop - clientHeight < 100) {
      scrollArea.scrollIntoView({ behavior: "smooth" });
    }
  };


  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const userid = urlParams.get('user_id');
    const rol = urlParams.get('rol'); // ← Agregar esto
    setFirebaseUidUser(userid);
    setUserRol(rol || 'productor'); // ← Nuevo state
  }, []);
  
  const [userRol, setUserRol] = useState<string>('productor'); // ← Nuevo state

  // ← CARGAR MENSAJES
  const { messages, setMessages, loading: messagesLoading, error, refetch } = useChatMessages(
    activeConversationId, 
    firebaseUidUser
  );

  // ← SCROLL cuando cambian mensajes
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  

  const handleSendMessage = async (message: string) => {
    if (!activeConversationId) return;

    try {
      const response = await fetch(
        `https://nonbotanical-stacy-uncriminally.ngrok-free.dev/agrosync-api/chat/conversations/${activeConversationId}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "69420" // Esto es lo que rompe el bloqueo
          },
          body: JSON.stringify({
            firebase_uid_user: firebaseUidUser,
            content: message,
            rol: userRol  // ← Ya no hardcode
          }),
        }
      );

      if (!response.ok) throw new Error("Error al enviar");
      
      const newMessages = await response.json();
      setMessages(prev => [...prev, ...newMessages]);
      
    } catch (err) {
      console.error("Error:", err);
    }
  };


  const handleSuggestionClick = (message: string) => {
    // TODO: sendMessage
    console.log("Suggestion:", message);
  };

  return (
  <div className="flex h-screen bg-background overflow-hidden">
    {/* 1. SIDEBAR DESKTOP - FIJO */}
    <div className="hidden md:flex h-full w-48 lg:w-56 xl:w-64 flex-shrink-0 bg-sidebar z-30">
      <ChatSidebar
        firebaseUidUser={firebaseUidUser}
        activeConversationId={activeConversationId}
        onSelectConversation={setActiveConversationId}
        onNewConversation={(conversationId) => setActiveConversationId(conversationId)}
        onDeleteConversation={async (id) => {
          // tu código delete aquí
        }}
      />
    </div>

    {/* 2. MOBILE OVERLAY + SIDEBAR */}
    {sidebarOpen && (
  <>
    {/* Overlay negro - SOLO hasta lg */}
    <div 
      className="fixed inset-0 z-40 bg-black/50 lg:hidden"  // ← Asegúrate que tenga lg:hidden
      onClick={() => setSidebarOpen(false)}
    />
    {/* Sidebar slide - SOLO hasta lg */}
    <div className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 sm:w-80 bg-sidebar shadow-2xl transform 
                    -translate-x-full transition-transform duration-300 ease-in-out">
      <ChatSidebar
            firebaseUidUser={firebaseUidUser}
            activeConversationId={activeConversationId}
            onSelectConversation={setActiveConversationId}
            onNewConversation={(conversationId) => setActiveConversationId(conversationId)}
            onDeleteConversation={async (id) => {
              // tu código delete aquí
            }}
           onClose={() => setSidebarOpen(false)}
      />
    </div>
  </>
)}

    {/* 3. MAIN CHAT AREA */}
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Header */}
      <header className="flex h-14 items-center gap-4 border-b border-border bg-card px-4 z-20 sticky top-0">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden shrink-0"  // ← CAMBIA md:hidden → lg:hidden
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>


        <h1 className="font-semibold text-foreground truncate flex-1">
          {activeConversationId ? "Conversación" : "AgroSync AI"}
        </h1>
      </header>

      {/* Messages + Input */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-auto">
          {activeConversationId && !messagesLoading && messages.length > 0 ? (
            <ScrollArea className="h-full px-4 md:px-8 py-6">
              <div className="max-w-4xl mx-auto space-y-4">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    content={message.content}
                    role={message.role as "user" | "assistant"}
                  />
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          ) : (
            // resto de tus estados (loading, error, welcome)
            <ChatWelcome onSuggestionClick={handleSuggestionClick} />
          )}
        </div>

        {/* Input SIEMPRE visible */}
        <ChatInput onSendMessage={handleSendMessage} isLoading={messagesLoading} />
      </div>
    </div>
  </div>
);

};

export default Index;
