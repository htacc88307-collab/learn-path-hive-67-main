import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Brain,
  Plus,
  MessageSquare,
  Heart,
  MessageCircle,
  Clock,
  Users,
  Send
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AuthModal } from "@/components/auth/AuthModal";
import { AIChat } from "@/components/chat/AIChat";

interface SocialPost {
  id: string;
  content: string;
  anonymous_name: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  user_id: string;
}

const anonymousNames = [
  "CyberLearner", "QuantumCoder", "NeonMaster", "PixelSage", "DataNinja",
  "CodeWizard", "TechGuru", "SkillSeeker", "ByteWarrior", "DigitalNomad",
  "ChromeKnight", "VoidHacker", "NanoExpert", "CyberMage", "TechSamurai"
];

const getRandomAnonymousName = () => {
  return anonymousNames[Math.floor(Math.random() * anonymousNames.length)] + Math.floor(Math.random() * 1000);
};

export default function Community() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [postContent, setPostContent] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('social_posts' as any)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setPosts((data as any) || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading posts",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!postContent.trim()) return;
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setAuthModalOpen(true);
        return;
      }

      const { error } = await supabase
        .from('social_posts' as any)
        .insert({
          content: postContent,
          user_id: user.id,
          anonymous_name: getRandomAnonymousName(),
        });

      if (error) throw error;

      toast({
        title: "Post shared!",
        description: "Your anonymous post has been shared with the community.",
      });
      
      setCreateModalOpen(false);
      setPostContent("");
      fetchPosts();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error creating post",
        description: error.message,
      });
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setAuthModalOpen(true);
        return;
      }

      const { error } = await supabase
        .from('social_posts' as any)
        .update({ 
          likes_count: (posts.find(p => p.id === postId)?.likes_count || 0) + 1 
        })
        .eq('id', postId);

      if (error) throw error;
      
      fetchPosts();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error liking post",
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
              <Link to="/skill-swap" className="text-muted-foreground hover:text-foreground transition-colors">Skill Swap</Link>
              <Link to="/community" className="text-foreground font-medium">Community</Link>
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
              <span className="bg-gradient-primary bg-clip-text text-transparent">Anonymous</span>
              <br />
              <span className="bg-gradient-secondary bg-clip-text text-transparent">Community</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Share your thoughts, experiences, and questions anonymously with fellow learners.
            </p>
            
            <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-gradient-primary hover:shadow-neon transition-all duration-300">
                  <Plus className="w-5 h-5 mr-2" />
                  Share Anonymously
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-gradient-card border-border/50 backdrop-blur-xl">
                <DialogHeader>
                  <DialogTitle>Share Your Thoughts</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Textarea
                    placeholder="What's on your mind? Share your learning journey, ask questions, or give advice..."
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="min-h-[120px] bg-input/50 border-border/50"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Posted as: {getRandomAnonymousName()}
                    </span>
                    <Button 
                      onClick={handleCreatePost}
                      disabled={!postContent.trim()}
                      className="bg-gradient-accent hover:shadow-hologram"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Posts Feed */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="space-y-6">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <Card key={i} className="bg-gradient-card border-border/50 animate-pulse">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-muted/50 rounded-full" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 bg-muted/50 rounded w-1/3" />
                        <div className="h-3 bg-muted/50 rounded w-1/4" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 bg-muted/50 rounded" />
                      <div className="h-3 bg-muted/50 rounded w-4/5" />
                      <div className="h-3 bg-muted/50 rounded w-3/5" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              posts.map((post) => (
                <Card 
                  key={post.id} 
                  className="bg-gradient-card border-border/50 hover:shadow-cyber transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-primary">{post.anonymous_name}</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 mr-1" />
                            {new Date(post.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-foreground mb-4 leading-relaxed">
                      {post.content}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleLike(post.id)}
                          className="text-muted-foreground hover:text-red-500 transition-colors"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes_count}
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.comments_count}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
          
          {!loading && posts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-2xl font-bold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-6">
                Be the first to share something with the community!
              </p>
              <Button 
                onClick={() => setCreateModalOpen(true)}
                className="bg-gradient-primary hover:shadow-neon"
              >
                <Plus className="w-4 h-4 mr-2" />
                Share First Post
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