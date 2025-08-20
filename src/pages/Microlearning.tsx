import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain,
  Play,
  CheckCircle,
  Clock,
  BookOpen,
  Coins,
  ArrowRight,
  Trophy
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface MicroModule {
  id: string;
  course_id: string;
  title: string;
  content: string;
  order_index: number;
  duration_minutes: number;
  video_url: string;
  is_completed: boolean;
  user_id: string;
}

export default function Microlearning() {
  const [modules, setModules] = useState<MicroModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentModule, setCurrentModule] = useState<MicroModule | null>(null);
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('course');
  const { toast } = useToast();

  useEffect(() => {
    if (courseId) {
      fetchModules();
    }
  }, [courseId]);

  const fetchModules = async () => {
    try {
      const { data, error } = await supabase
        .from('microlearning_modules' as any)
        .select('*')
        .eq('course_id', courseId)
        .order('order_index', { ascending: true });

      if (error) throw error;
      setModules((data as any) || []);
      if (data && data.length > 0) {
        const firstIncomplete = (data as any).find((m: any) => !m.is_completed) || (data as any)[0];
        setCurrentModule(firstIncomplete);
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading modules",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteModule = async (moduleId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from('microlearning_modules' as any)
        .update({ 
          is_completed: true,
          user_id: user.id 
        })
        .eq('id', moduleId);

      if (error) throw error;

      // Award tokens
      await supabase
        .from('tokens' as any)
        .insert({
          user_id: user.id,
          amount: 5,
          earned_from: 'microlearning_completion',
        });

      toast({
        title: "Module completed!",
        description: "You earned 5 tokens for completing this module.",
      });
      
      fetchModules();
      
      // Move to next module
      const currentIndex = modules.findIndex(m => m.id === moduleId);
      if (currentIndex < modules.length - 1) {
        setCurrentModule(modules[currentIndex + 1]);
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error completing module",
        description: error.message,
      });
    }
  };

  const completedCount = modules.filter(m => m.is_completed).length;
  const progressPercentage = modules.length > 0 ? (completedCount / modules.length) * 100 : 0;

  if (!courseId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No course selected</h2>
          <Link to="/courses">
            <Button className="bg-gradient-primary hover:shadow-neon">
              Browse Courses
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-medium">{completedCount}/{modules.length} completed</span>
              </div>
              <Link to="/courses">
                <Button variant="outline" className="border-border/50 hover:bg-muted/50">
                  Back to Courses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">Microlearning Journey</h1>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Course Progress</span>
                <span className="text-sm font-medium">{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Module List */}
            <div className="lg:col-span-1">
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Learning Modules
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <div key={i} className="h-16 bg-muted/20 rounded animate-pulse" />
                    ))
                  ) : (
                    modules.map((module, index) => (
                      <div
                        key={module.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                          currentModule?.id === module.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border/20 hover:border-border/50'
                        }`}
                        onClick={() => setCurrentModule(module)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-sm line-clamp-2">{module.title}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Clock className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">
                                {module.duration_minutes} min
                              </span>
                            </div>
                          </div>
                          <div className="ml-2">
                            {module.is_completed ? (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Current Module */}
            <div className="lg:col-span-2">
              {currentModule ? (
                <Card className="bg-gradient-card border-border/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{currentModule.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2">
                          <Clock className="w-4 h-4" />
                          {currentModule.duration_minutes} minutes
                          <Badge className="bg-gradient-secondary text-secondary-foreground ml-2">
                            <Coins className="w-3 h-3 mr-1" />
                            5 tokens
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {/* Video Player */}
                    {currentModule.video_url && (
                      <div className="aspect-video bg-muted/20 rounded-lg overflow-hidden">
                        <video 
                          src={currentModule.video_url} 
                          controls 
                          className="w-full h-full"
                          poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Module Content</h3>
                      <div className="prose prose-sm max-w-none text-muted-foreground">
                        <p>{currentModule.content}</p>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-6 border-t border-border/20">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Trophy className="w-4 h-4" />
                        Complete to earn 5 tokens
                      </div>
                      
                      {!currentModule.is_completed ? (
                        <Button 
                          onClick={() => handleCompleteModule(currentModule.id)}
                          className="bg-gradient-primary hover:shadow-neon"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Complete
                        </Button>
                      ) : (
                        <div className="flex items-center gap-2 text-green-500">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Completed</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-gradient-card border-border/50">
                  <CardContent className="flex items-center justify-center py-20">
                    <div className="text-center">
                      <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Select a Module</h3>
                      <p className="text-muted-foreground">
                        Choose a learning module from the sidebar to get started
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}