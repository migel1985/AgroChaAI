// hooks/useChatMessages.ts
import { useState, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export function useChatMessages(conversationId: string | null, firebaseUidUser: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = async () => {
    if (!conversationId) {
      setMessages([]);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `https://nonbotanical-stacy-uncriminally.ngrok-free.dev/agrosync-api/chat/conversations/${conversationId}/messages`,
        {
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "69420" // Esto es lo que rompe el bloqueo
          }
        }
      );
      
      if (!response.ok) throw new Error("Error al cargar mensajes");
      
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [conversationId]);

  return { 
    messages, 
    setMessages,  // ← AÑADIR
    loading, 
    error, 
    refetch: fetchMessages 
  };
}
