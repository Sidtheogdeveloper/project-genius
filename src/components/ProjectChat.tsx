import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User, Sparkles, Loader2, MessageSquare, X, Download } from "lucide-react";
import { ProjectOutput } from "@/types/project";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { CodeBlock } from "./CodeBlock";
import { toast } from "@/hooks/use-toast";
import jsPDF from "jspdf";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ProjectChatProps {
  projectOutput: ProjectOutput;
  onClose?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/project-chat`;

const suggestedQuestions = [
  "How do I start implementing this project?",
  "Help me write an abstract for a research paper",
  "What are the key challenges I might face?",
  "Explain the technical architecture in detail",
  "How can I make this project stand out?",
];

export function ProjectChat({ projectOutput, onClose, isFullscreen = false, onToggleFullscreen }: ProjectChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const exportToPdf = () => {
    if (messages.length === 0) {
      toast({
        title: "No messages to export",
        description: "Start a conversation first before exporting.",
        variant: "destructive",
      });
      return;
    }

    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPos = margin;

    const addText = (text: string, fontSize: number, isBold = false, color: [number, number, number] = [0, 0, 0]) => {
      pdf.setFontSize(fontSize);
      pdf.setFont("helvetica", isBold ? "bold" : "normal");
      pdf.setTextColor(...color);
      const lines = pdf.splitTextToSize(text, maxWidth);
      
      for (const line of lines) {
        if (yPos > pageHeight - margin) {
          pdf.addPage();
          yPos = margin;
        }
        pdf.text(line, margin, yPos);
        yPos += fontSize * 0.5;
      }
      yPos += 5;
    };

    addText("Project Chat Export", 18, true);
    addText(`Generated: ${new Date().toLocaleString()}`, 10, false, [100, 100, 100]);
    yPos += 5;

    addText("Project Details", 14, true);
    addText(`Title: ${projectOutput.title}`, 11);
    addText(`Problem: ${projectOutput.problemStatement}`, 10, false, [60, 60, 60]);
    const techList = [
      ...projectOutput.techStack.frontend,
      ...projectOutput.techStack.backend,
      ...projectOutput.techStack.database,
    ].filter(Boolean);
    if (techList.length > 0) {
      addText(`Tech Stack: ${techList.join(", ")}`, 10, false, [60, 60, 60]);
    }
    yPos += 10;

    pdf.setDrawColor(200, 200, 200);
    pdf.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;

    addText("Conversation", 14, true);
    yPos += 5;

    messages.forEach((message) => {
      const role = message.role === "user" ? "You" : "AI Assistant";
      const roleColor: [number, number, number] = message.role === "user" ? [120, 80, 200] : [100, 50, 150];
      
      addText(`${role}:`, 11, true, roleColor);
      addText(message.content, 10, false, [40, 40, 40]);
      yPos += 5;
    });

    pdf.save(`${projectOutput.title.replace(/[^a-zA-Z0-9]/g, "_")}_chat.pdf`);
    
    toast({
      title: "Chat exported",
      description: "Your conversation has been saved as a PDF.",
    });
  };

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    let assistantContent = "";

    const updateAssistant = (chunk: string) => {
      assistantContent += chunk;
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => 
            i === prev.length - 1 ? { ...m, content: assistantContent } : m
          );
        }
        return [...prev, { role: "assistant", content: assistantContent }];
      });
    };

    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          projectContext: projectOutput,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) updateAssistant(content);
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : "Unknown error"}. Please try again.` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col h-full glass rounded-2xl overflow-hidden shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl gradient-hero shadow-soft flex-shrink-0">
            <MessageSquare className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">Project Assistant</h3>
            <p className="text-xs text-muted-foreground truncate">Ask anything about your project</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onToggleFullscreen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleFullscreen}
              className="rounded-full"
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              {isFullscreen ? (
                <span className="text-sm font-semibold">−</span>
              ) : (
                <span className="text-sm font-semibold">⤢</span>
              )}
            </Button>
          )}
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={exportToPdf} className="gap-1.5">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full" aria-label="Close chat">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="space-y-6">
            <div className="text-center py-10">
              <div className="inline-flex p-4 rounded-2xl gradient-hero shadow-glow mb-6 animate-float">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
              <h4 className="font-display font-semibold text-foreground text-lg mb-2">
                Let's dive deeper into your project!
              </h4>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                I can help you understand, implement, and write about "{projectOutput.title}"
              </p>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
                Suggested questions
              </p>
              {suggestedQuestions.map((question, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(question)}
                  className="w-full text-left p-3.5 rounded-xl glass border border-border/50 hover:border-primary/30 hover:shadow-soft transition-all duration-300 text-sm text-foreground group"
                >
                  <span className="group-hover:text-primary transition-colors">{question}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, i) => (
              <div
                key={i}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="flex-shrink-0 p-2 rounded-xl gradient-hero h-fit shadow-soft">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 max-w-[85%] min-w-0 overflow-hidden",
                    message.role === "user"
                      ? "gradient-hero text-primary-foreground shadow-soft"
                      : "glass border border-border/50 text-foreground"
                  )}
                >
                  {message.role === "assistant" ? (
                    <div className="text-sm prose prose-sm dark:prose-invert max-w-none min-w-0 prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5 prose-headings:my-2 prose-headings:font-display prose-pre:max-w-full prose-pre:overflow-x-auto overflow-x-hidden">
                      <ReactMarkdown
                        components={{
                          code({ node, className, children, ...props }) {
                            const match = /language-(\w+)/.exec(className || "");
                            const isInline = !match && !String(children).includes("\n");
                            
                            if (isInline) {
                              return (
                                <code className="bg-muted/50 px-1.5 py-0.5 rounded-md text-primary text-sm font-mono" {...props}>
                                  {children}
                                </code>
                              );
                            }
                            
                            return (
                              <CodeBlock language={match?.[1]}>
                                {String(children).replace(/\n$/, "")}
                              </CodeBlock>
                            );
                          },
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <div className="text-sm whitespace-pre-wrap">
                      {message.content}
                    </div>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="flex-shrink-0 p-2 rounded-xl bg-secondary h-fit">
                    <User className="h-4 w-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 p-2 rounded-xl gradient-hero h-fit shadow-soft">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="glass border border-border/50 rounded-2xl px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border/50">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about implementation, research paper, insights..."
            className="min-h-[48px] max-h-32 resize-none rounded-xl glass border-border/50 focus:border-primary/50"
            disabled={isLoading}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="h-[48px] w-[48px] rounded-xl gradient-hero shadow-soft"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}