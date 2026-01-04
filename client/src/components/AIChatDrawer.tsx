import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { MessageCircle, Send, Loader2, HelpCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { apiRequest } from "@/lib/queryClient";
import { useChatContext } from "@/contexts/ChatContext";
import ReactMarkdown from "react-markdown";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatContextData {
  selectedAlertId?: string;
  selectedAlert?: any;
  filters?: any;
}

interface AIChatDrawerProps {
  filters?: any;
}

const SUGGESTED_PROMPTS = [
  "What is a TFR?",
  "What does this alert mean?",
  "How do I get SMS alerts?",
  "What are weather watches vs warnings?",
  "Where can I find preparedness resources?",
];

export function AIChatDrawer({ filters }: AIChatDrawerProps) {
  const { isOpen, closeChat, openChat, selectedAlert, clearSelectedAlert } = useChatContext();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pendingExplain, setPendingExplain] = useState(false);

  useEffect(() => {
    if (isOpen && selectedAlert && !pendingExplain) {
      setPendingExplain(true);
      const explainMessage = `Please explain this alert: "${selectedAlert.title}"`;
      chatMutation.mutate(explainMessage);
    }
  }, [isOpen, selectedAlert]);

  const context: ChatContextData = {
    selectedAlert: selectedAlert || undefined,
    filters,
  };

  const chatMutation = useMutation({
    mutationFn: async (userMessage: string) => {
      const newMessages: ChatMessage[] = [...messages, { role: "user", content: userMessage }];
      const response = await apiRequest("POST", "/api/ai/chat", {
        messages: newMessages,
        context,
      });
      return response.json();
    },
    onSuccess: (data, userMessage) => {
      setMessages((prev) => [
        ...prev,
        { role: "user", content: userMessage },
        { role: "assistant", content: data.reply },
      ]);
      setPendingExplain(false);
    },
    onError: () => {
      setPendingExplain(false);
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatMutation.isPending]);

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;
    const message = input.trim();
    setInput("");
    chatMutation.mutate(message);
  };

  const handlePromptClick = (prompt: string) => {
    if (chatMutation.isPending) return;
    chatMutation.mutate(prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClose = () => {
    closeChat();
    clearSelectedAlert();
  };

  return (
    <>
      <Button
        className="shadow-lg"
        size="lg"
        onClick={openChat}
        data-testid="button-open-chat"
        style={{
          position: "fixed",
          bottom: 0,
          right: "1.5rem",
          zIndex: 100,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        }}
      >
        <HelpCircle className="w-5 h-5 mr-2" />
        Help / Explain Alerts
      </Button>

      <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Alert Explainer
              </div>
            </SheetTitle>
            {selectedAlert && (
              <div className="mt-2 p-2 bg-muted rounded-md text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium line-clamp-1">{selectedAlert.title}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 shrink-0"
                    onClick={clearSelectedAlert}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            )}
          </SheetHeader>

          <div className="px-4 py-2 bg-amber-50 dark:bg-amber-950/30 border-b text-xs text-amber-800 dark:text-amber-200">
            Informational only. Follow official guidance for emergencies.
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Ask me about alerts, what they mean, or how to stay prepared. I can help explain official terminology and point you to resources.
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">Try asking:</p>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTED_PROMPTS.map((prompt) => (
                        <Badge
                          key={prompt}
                          variant="secondary"
                          className="cursor-pointer text-xs"
                          onClick={() => handlePromptClick(prompt)}
                          data-testid={`chip-prompt-${prompt.slice(0, 10)}`}
                        >
                          {prompt}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                    data-testid={`chat-message-${idx}`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    )}
                  </div>
                </div>
              ))}

              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg px-3 py-2 text-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Thinking...
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {messages.length > 0 && (
            <div className="px-4 py-2 border-t">
              <div className="flex flex-wrap gap-1">
                {SUGGESTED_PROMPTS.slice(0, 3).map((prompt) => (
                  <Badge
                    key={prompt}
                    variant="outline"
                    className="cursor-pointer text-xs"
                    onClick={() => handlePromptClick(prompt)}
                  >
                    {prompt}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Ask about alerts..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={chatMutation.isPending}
                data-testid="input-chat"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!input.trim() || chatMutation.isPending}
                data-testid="button-send-chat"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
