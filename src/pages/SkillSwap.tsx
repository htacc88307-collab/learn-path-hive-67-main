import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Brain,
  Plus,
  MessageSquare,
  Users,
  ArrowLeftRight,
  Coins,
  Clock,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AuthModal } from "@/components/auth/AuthModal";
import { AIChat } from "@/components/chat/AIChat";

interface SkillSwap {
  id: string;
  skill_offered: string;
  skill_wanted: string;
  description: string;
  status: string;
  tokens_reward: number;
  created_at: string;
  requester_id: string;
  provider_id?: string;
}

export default function SkillSwap() {
  const [swaps, setSwaps] = useState<SkillSwap[]>([]);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    skill_offered: "",
    skill_wanted: "",
    description: "",
    tokens_reward: 10,
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchSkillSwaps();
  }, []);

  const fetchSkillSwaps = async () => {
    try {
      const { data, error } = await supabase
        .from('skill_swaps' as any)
        .select('*')
        .eq('status', 'open')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSwaps((data as any) || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading skill swaps",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSwap = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setAuthModalOpen(true);
        return;
      }

      const { error } = await supabase
        .from('skill_swaps' as any)
        .insert({
          ...formData,
          requester_id: user.id,
        });

      if (error) throw error;

      toast({
        title: "Skill swap created!",
        description: "Your skill swap request has been posted.",
      });
      
      setCreateModalOpen(false);
      setFormData({
        skill_offered: "",
        skill_wanted: "",
        description: "",
        tokens_reward: 10,
      });
      fetchSkillSwaps();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error creating skill swap",
        description: error.message,
      });
    }
  };

  const handleMatch = async (swapId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setAuthModalOpen(true);
        return;
      }

      const { error } = await supabase
        .from('skill_swaps' as any)
        .update({ 
          status: 'matched',
          provider_id: user.id 
        })
        .eq('id', swapId);

      if (error) throw error;

      toast({
        title: "Skill swap matched!",
        description: "You've been matched for this skill exchange.",
      });
      
      fetchSkillSwaps();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error matching skill swap",
        description: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/20 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="absolute -inset-1 bg-gradient-primary opacity-20 rounded-xl blur animate-pulse" />
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SkillSwap
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
              <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">Products</Link>
              <Link to="/skill-swap" className="text-foreground font-medium">Skill Swap</Link>
              <Link to="/community" className="text-muted-foreground hover:text-foreground transition-colors">Community</Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => setChatOpen(true)}
                className="border-border/50 hover:bg-muted/50"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Ask AI
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setAuthModalOpen(true)}
                className="border-border/50 hover:bg-muted/50"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="absolute inset-0 bg-gradient-cyber animate-pulse" />
        
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Skill</span>
              <br />
              <span className="bg-gradient-secondary bg-clip-text text-transparent">Exchange</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Trade your expertise with others. Teach what you know, learn what you need.
            </p>
            
            <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-gradient-primary hover:shadow-neon transition-all duration-300">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Skill Swap
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-gradient-card border-border/50 backdrop-blur-xl">
                <DialogHeader>
                  <DialogTitle>Create Skill Swap</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateSwap} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="skill_offered">Skill You Offer</Label>
                    <Input
                      id="skill_offered"
                      placeholder="e.g., React Development, Graphic Design"
                      value={formData.skill_offered}
                      onChange={(e) => setFormData({ ...formData, skill_offered: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="skill_wanted">Skill You Want</Label>
                    <Input
                      id="skill_wanted"
                      placeholder="e.g., Digital Marketing, Video Editing"
                      value={formData.skill_wanted}
                      onChange={(e) => setFormData({ ...formData, skill_wanted: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what you can teach and what you want to learn..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tokens_reward">Token Reward</Label>
                    <Input
                      id="tokens_reward"
                      type="number"
                      min="5"
                      max="100"
                      value={formData.tokens_reward}
                      onChange={(e) => setFormData({ ...formData, tokens_reward: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-accent hover:shadow-hologram">
                    Create Swap
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Skill Swaps Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <Card key={i} className="bg-gradient-card border-border/50 animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-muted/50 rounded w-3/4" />
                    <div className="h-3 bg-muted/50 rounded w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 bg-muted/50 rounded" />
                      <div className="h-3 bg-muted/50 rounded w-2/3" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              swaps.map((swap) => (
                <Card 
                  key={swap.id} 
                  className="bg-gradient-card border-border/50 hover:shadow-cyber transition-all duration-500 hover:-translate-y-2 group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-gradient-secondary text-secondary-foreground">
                        <Coins className="w-3 h-3 mr-1" />
                        {swap.tokens_reward} tokens
                      </Badge>
                      <Badge variant="outline" className="border-border/50">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Date(swap.created_at).toLocaleDateString()}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-skill-web">{swap.skill_offered}</span>
                      <ArrowLeftRight className="w-4 h-4 text-muted-foreground" />
                      <span className="text-skill-data">{swap.skill_wanted}</span>
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <CardDescription className="mb-4 line-clamp-3">
                      {swap.description}
                    </CardDescription>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="w-4 h-4 mr-1" />
                        Looking for match
                      </div>
                      <Button 
                        size="sm"
                        onClick={() => handleMatch(swap.id)}
                        className="bg-gradient-accent hover:shadow-hologram transition-all duration-300"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Match
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
          
          {!loading && swaps.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-2">No skill swaps available</h3>
              <p className="text-muted-foreground mb-6">
                Be the first to create a skill exchange opportunity!
              </p>
              <Button 
                onClick={() => setCreateModalOpen(true)}
                className="bg-gradient-primary hover:shadow-neon"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Skill Swap
              </Button>
            </div>
          )}
        </div>
      </section>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <AIChat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}