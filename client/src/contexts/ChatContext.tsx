import { createContext, useContext, useState, useCallback } from "react";
import type { NormalizedItem } from "@shared/schema";

interface ChatContextValue {
  selectedAlert: NormalizedItem | null;
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  explainAlert: (alert: NormalizedItem) => void;
  clearSelectedAlert: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [selectedAlert, setSelectedAlert] = useState<NormalizedItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openChat = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const explainAlert = useCallback((alert: NormalizedItem) => {
    setSelectedAlert(alert);
    setIsOpen(true);
  }, []);

  const clearSelectedAlert = useCallback(() => {
    setSelectedAlert(null);
  }, []);

  return (
    <ChatContext.Provider
      value={{
        selectedAlert,
        isOpen,
        openChat,
        closeChat,
        explainAlert,
        clearSelectedAlert,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}
