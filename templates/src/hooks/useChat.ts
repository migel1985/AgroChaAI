import { useState, useCallback } from "react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: Date;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const generateTitle = (message: string) => {
  const maxLength = 30;
  return message.length > maxLength 
    ? message.substring(0, maxLength) + "..." 
    : message;
};

// Respuestas simuladas para demostración
const simulatedResponses = [
  "¡Excelente pregunta! En agricultura sostenible, es fundamental considerar varios factores como el clima, el tipo de suelo y la disponibilidad de agua. Te recomiendo analizar las condiciones específicas de tu terreno antes de tomar decisiones.",
  "Para optimizar tus cultivos, te sugiero implementar técnicas de agricultura de precisión. Esto incluye el uso de sensores IoT para monitorear humedad del suelo, temperatura y otros parámetros clave en tiempo real.",
  "El control integrado de plagas (MIP) es una estrategia efectiva que combina métodos biológicos, culturales y químicos de manera responsable. Puedo explicarte más sobre cada uno de estos métodos.",
  "La rotación de cultivos es una práctica ancestral pero muy efectiva. Ayuda a mantener la salud del suelo, reduce la presión de plagas y mejora el rendimiento general de tu producción agrícola.",
  "El riego por goteo es una de las tecnologías más eficientes para el uso del agua en agricultura. Puede reducir el consumo de agua hasta en un 60% comparado con métodos tradicionales.",
];

export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const createNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: generateId(),
      title: "Nueva conversación",
      messages: [],
      timestamp: new Date(),
    };
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!activeConversationId) {
      // Create new conversation if none active
      const newConversation: Conversation = {
        id: generateId(),
        title: generateTitle(content),
        messages: [],
        timestamp: new Date(),
      };
      setConversations(prev => [newConversation, ...prev]);
      setActiveConversationId(newConversation.id);
      
      // Add user message
      const userMessage: Message = { id: generateId(), role: "user", content };
      setConversations(prev => 
        prev.map(c => 
          c.id === newConversation.id 
            ? { ...c, messages: [...c.messages, userMessage] }
            : c
        )
      );

      // Simulate AI response
      setIsLoading(true);
      setTimeout(() => {
        const aiMessage: Message = {
          id: generateId(),
          role: "assistant",
          content: simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)],
        };
        setConversations(prev =>
          prev.map(c =>
            c.id === newConversation.id
              ? { ...c, messages: [...c.messages, aiMessage] }
              : c
          )
        );
        setIsLoading(false);
      }, 1500);
      return;
    }

    // Add user message to existing conversation
    const userMessage: Message = { id: generateId(), role: "user", content };
    setConversations(prev =>
      prev.map(c =>
        c.id === activeConversationId
          ? { 
              ...c, 
              messages: [...c.messages, userMessage],
              title: c.messages.length === 0 ? generateTitle(content) : c.title,
            }
          : c
      )
    );

    // Simulate AI response
    setIsLoading(true);
    setTimeout(() => {
      const aiMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)],
      };
      setConversations(prev =>
        prev.map(c =>
          c.id === activeConversationId
            ? { ...c, messages: [...c.messages, aiMessage] }
            : c
        )
      );
      setIsLoading(false);
    }, 1500);
  }, [activeConversationId]);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(null);
    }
  }, [activeConversationId]);

  return {
    conversations,
    activeConversation,
    activeConversationId,
    isLoading,
    setActiveConversationId,
    createNewConversation,
    sendMessage,
    deleteConversation,
  };
}
