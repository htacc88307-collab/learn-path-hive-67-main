import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Users, 
  Calendar, 
  Award, 
  BookOpen, 
  MessageSquare, 
  ShoppingBag, 
  FileText, 
  Map, 
  Briefcase, 
  Share2, 
  Coins, 
  Trophy, 
  UserCheck,
  Star,
  Brain,
  Video,
  Clock,
  Target,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const features = [
    { icon: Play, title: "Video Lessons", description: "Interactive video content with chapters, transcripts, and discussions", color: "text-learning-blue" },
    { icon: Users, title: "1-on-1 Sessions", description: "Personal mentoring and live sessions with experts", color: "text-learning-green" },
    { icon: Calendar, title: "Future Classes", description: "Upcoming courses and live sessions calendar", color: "text-learning-purple" },
    { icon: Award, title: "Certifications", description: "Earn verified certificates and digital badges", color: "text-accent" },
    { icon: BookOpen, title: "Knowledge Hub", description: "Organized by categories, tags, and skill levels", color: "text-learning-orange" },
    { icon: MessageSquare, title: "What to Learn AI", description: "Personalized learning path recommendations", color: "text-learning-pink" },
    { icon: ShoppingBag, title: "Marketplace", description: "Buy and sell learning resources and products", color: "text-learning-blue" },
    { icon: FileText, title: "Blogs & eBooks", description: "Rich content creation and reading platform", color: "text-learning-green" },
    { icon: Map, title: "Learning Roadmaps", description: "Structured career change pathways", color: "text-learning-purple" },
    { icon: Coins, title: "Point System", description: "Earn points to unlock premium content", color: "text-accent" },
    { icon: Trophy, title: "Leaderboards", description: "Compete and track your learning progress", color: "text-learning-orange" },
    { icon: UserCheck, title: "Mentor Network", description: "Connect with industry experts and mentors", color: "text-learning-pink" }
  ];

  const trendingCourses = [
    { title: "Full Stack Web Development", instructor: "Sarah Chen", rating: 4.9, students: 12500, price: "$129", level: "Intermediate", image: "🚀" },
    { title: "AI & Machine Learning", instructor: "Dr. Alex Kumar", rating: 4.8, students: 8900, price: "$179", level: "Advanced", image: "🤖" },
    { title: "UX Design Mastery", instructor: "Emma Rodriguez", rating: 4.9, students: 15600, price: "$99", level: "Beginner", image: "🎨" },
    { title: "Data Science Bootcamp", instructor: "Michael Zhang", rating: 4.7, students: 6700, price: "$149", level: "Intermediate", image: "📊" }
  ];

  const mentors = [
    { name: "Sarah Chen", expertise: "Full Stack Development", sessions: 450, rating: 4.9, image: "👩‍💻" },
    { name: "Dr. Alex Kumar", expertise: "AI/ML Engineering", sessions: 320, rating: 4.8, image: "👨‍🔬" },
    { name: "Emma Rodriguez", expertise: "UX/UI Design", sessions: 580, rating: 4.9, image: "👩‍🎨" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SkillShare
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
              <Link to="/mentors" className="text-muted-foreground hover:text-foreground transition-colors">Mentors</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={async () => { await supabase.auth.signOut(); window.location.assign('/login'); }}>Logout</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
              Learn, Teach, Grow Together
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our community-driven platform where knowledge flows freely. Master new skills, mentor others, and unlock your potential with personalized learning paths.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-6">
                <Play className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <MessageSquare className="w-5 h-5 mr-2" />
                Ask AI "What to Learn"
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Learners</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">2K+</div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-learning-green">500+</div>
                <div className="text-sm text-muted-foreground">Mentors</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Learn & Teach</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From video lessons to AI-powered recommendations, we've built a comprehensive ecosystem for modern learning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <feature.icon className={`w-8 h-8 ${feature.color} mb-2`} />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Trending Courses</h2>
              <p className="text-muted-foreground">Most popular courses this month</p>
            </div>
            <Link to="/courses">
              <Button variant="outline">View All Courses</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingCourses.map((course, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="text-4xl mb-3">{course.image}</div>
                  <Badge variant="secondary" className="w-fit mb-2">{course.level}</Badge>
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                  <CardDescription className="text-sm">by {course.instructor}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {course.rating}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {course.students.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{course.price}</span>
                    <Button size="sm" className="bg-gradient-primary">Enroll</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Mentors */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Top Mentors</h2>
              <p className="text-muted-foreground">Connect with industry experts</p>
            </div>
            <Link to="/mentors">
              <Button variant="outline">View All Mentors</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mentors.map((mentor, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4">{mentor.image}</div>
                  <CardTitle>{mentor.name}</CardTitle>
                  <CardDescription>{mentor.expertise}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-2xl font-bold text-primary">{mentor.sessions}</div>
                      <div className="text-sm text-muted-foreground">Sessions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">{mentor.rating}</div>
                      <div className="text-sm text-muted-foreground">Rating</div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-accent">Book Session</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Level Up Your Learning</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Earn points, unlock content, and compete with learners worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Coins className="w-6 h-6 text-accent mr-2" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Learning Points</span>
                        <span className="text-accent font-bold">2,847 XP</span>
                      </div>
                      <Progress value={68} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Course Completion</span>
                        <span className="text-learning-green font-bold">8/12</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Mentoring Hours</span>
                        <span className="text-learning-blue font-bold">24 hrs</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold">Complete Courses</h3>
                  <p className="text-muted-foreground text-sm">Earn 100-500 XP per course completion</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-bold">Mentor Others</h3>
                  <p className="text-muted-foreground text-sm">Get 50 XP for every hour of mentoring</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-learning rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-bold">Unlock Premium</h3>
                  <p className="text-muted-foreground text-sm">Use points to access exclusive content</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-background/90"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of learners and mentors in our thriving community. Start learning today and unlock your potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow text-lg px-8 py-6">
              Join Free Today
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              Browse Courses
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">LearnPathHive</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Empowering learners and mentors worldwide through community-driven education.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Learn</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div><Link to="/courses" className="hover:text-foreground transition-colors">Browse Courses</Link></div>
                <div><Link to="/roadmaps" className="hover:text-foreground transition-colors">Learning Roadmaps</Link></div>
                <div><Link to="/certifications" className="hover:text-foreground transition-colors">Certifications</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div><Link to="/mentors" className="hover:text-foreground transition-colors">Find Mentors</Link></div>
                <div><Link to="/community" className="hover:text-foreground transition-colors">Community</Link></div>
                <div><Link to="/leaderboard" className="hover:text-foreground transition-colors">Leaderboard</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div><Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link></div>
                <div><Link to="/marketplace" className="hover:text-foreground transition-colors">Marketplace</Link></div>
                <div><Link to="/help" className="hover:text-foreground transition-colors">Help Center</Link></div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 SkillShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;