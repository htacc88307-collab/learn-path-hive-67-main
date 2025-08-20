import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIChat({ isOpen, onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI learning assistant. I can help you find the perfect courses, create learning paths, answer questions about any topic, and guide your skill development journey. What would you like to learn today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const simulateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("course") || lowerMessage.includes("learn")) {
      return "🚀 I'd be happy to help you find the perfect course! Based on our catalog, I recommend checking out our React Fundamentals course for beginners, or if you're interested in data science, our Python for Data Science course is very popular. What specific skills are you looking to develop?";
    }
    
    if (lowerMessage.includes("career") || lowerMessage.includes("job")) {
      return "💼 Great question about career development! I can help you create a personalized learning roadmap. What's your current background and what career direction interests you? We have pathways for web development, data science, design, and more.";
    }
    
    if (lowerMessage.includes("python")) {
      return "🐍 Python is an excellent choice! Our 'Python for Data Science' course covers NumPy, Pandas, Matplotlib, and Scikit-learn. It's perfect for beginners and includes hands-on projects. Would you like me to recommend a learning sequence?";
    }
    
    if (lowerMessage.includes("javascript") || lowerMessage.includes("js")) {
      return "⚡ JavaScript is the backbone of modern web development! I recommend starting with our 'React Fundamentals' course, then moving to 'Advanced JavaScript'. This will give you a solid foundation for frontend development. Are you interested in frontend, backend, or full-stack development?";
    }
    
    if (lowerMessage.includes("design") || lowerMessage.includes("ui") || lowerMessage.includes("ux")) {
      return "🎨 Design is such a creative field! Our 'UI/UX Design Mastery' course is perfect for beginners and covers user research, prototyping, and design systems. Plus, you'll learn industry-standard tools like Figma. Would you like to know about our design career pathway?";
    }
    
    return "🤖 That's an interesting question! I'm here to help you with your learning journey. I can recommend courses, create study plans, explain concepts, or help you choose a career path. Feel free to ask me about any subject - from programming and design to business and marketing. What specific area interests you most?";
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: simulateAIResponse(input),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl h-[600px] flex flex-col bg-gradient-card border-border/50 backdrop-blur-xl">
        <DialogHeader className="border-b border-border/20 pb-4">
          <DialogTitle className="flex items-center gap-2">
            <div className="relative">
              <Bot className="w-6 h-6 text-primary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
            </div>
            AI Learning Assistant
            <div className="flex items-center gap-1 text-xs bg-gradient-primary bg-clip-text text-transparent">
              <Sparkles className="w-3 h-3" />
              Powered by AI
            </div>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback
                    className={
                      message.role === "user"
                        ? "bg-gradient-secondary text-secondary-foreground"
                        : "bg-gradient-primary text-primary-foreground"
                    }
                  >
                    {message.role === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-gradient-secondary text-secondary-foreground ml-auto"
                      : "bg-muted/50 text-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="border-t border-border/20 p-4">
          <div className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about learning, courses, or career advice..."
              className="flex-1 bg-input/50 border-border/50"
              disabled={isLoading}
            />
            <Button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="shrink-0 bg-gradient-primary hover:shadow-neon transition-all duration-300"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <Zap className="w-3 h-3" />
            Ask about courses, career paths, or any learning topic
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}