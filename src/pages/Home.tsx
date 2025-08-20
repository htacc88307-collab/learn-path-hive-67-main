import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Zap, Users, Sparkles, ChevronRight, Play, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { AuthModal } from "@/components/auth/AuthModal";
import { AIChat } from "@/components/chat/AIChat";
import { supabase } from "@/integrations/supabase/client";

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Personalized course recommendations and adaptive learning paths"
    },
    {
      icon: Zap,
      title: "Real-time Skills",
      description: "Live coding sessions and instant feedback from mentors"
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Connect with learners and experts from around the world"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/20 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="absolute -inset-1 bg-gradient-primary opacity-20 rounded-xl blur animate-pulse" />
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SkillShare
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline"
                className="border-border/50 hover:bg-muted/50"
                onClick={async () => {
                  await supabase.auth.signOut();
                  window.location.assign('/login');
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="absolute inset-0 bg-gradient-cyber animate-pulse" />
        
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-full border border-border/20">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">Next-Gen Learning Platform</span>
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Master Skills,</span>
              <br />
              <span className="bg-gradient-secondary bg-clip-text text-transparent">Shape Future</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Experience the future of learning with AI-powered courses, real-time mentoring, 
              and immersive skill development in a cyberpunk-inspired environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/courses">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-neon text-lg px-8 py-6 rounded-xl group"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Explore Courses
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => setChatOpen(true)}
                className="text-lg px-8 py-6 rounded-xl border-border/50 hover:bg-gradient-secondary hover:text-secondary-foreground hover:border-transparent transition-all duration-300 group"
              >
                <MessageSquare className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Ask AI Assistant
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-cyber transition-all duration-500 hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="relative mx-auto mb-4">
                    <feature.icon className="w-12 h-12 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute -inset-2 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full blur transition-opacity duration-300" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-background/80" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of learners mastering skills for the future.
          </p>
          <Button 
            size="lg" 
            onClick={() => setAuthModalOpen(true)}
            className="bg-gradient-accent hover:shadow-hologram text-lg px-8 py-6 rounded-xl"
          >
            Start Learning Now
          </Button>
        </div>
      </section>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <AIChat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}