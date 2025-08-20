import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Settings, 
  BookOpen, 
  Award,
  Brain,
  Star,
  Trophy,
  Target,
  Calendar,
  Clock,
  Edit,
  Share2,
  Download,
  Eye,
  Heart,
  MessageCircle,
  Users,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  Twitter
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const Profile = () => {
  const userProfile = {
    name: "Sarah Chen",
    title: "Senior Full Stack Developer",
    company: "Google",
    location: "San Francisco, CA",
    email: "sarah.chen@email.com",
    phone: "+1 (555) 123-4567",
    website: "sarahchen.dev",
    bio: "Passionate full stack developer with 8+ years of experience building scalable web applications. Love mentoring aspiring developers and sharing knowledge through courses and articles.",
    avatar: "👩‍💻",
    joinedDate: "January 2022",
    totalPoints: 12847,
    level: 15,
    nextLevelPoints: 15000,
    streak: 47,
    social: {
      github: "sarahchen",
      linkedin: "sarahchen-dev",
      twitter: "sarahchendev"
    }
  };

  const achievements = [
    { icon: "🏆", title: "Top Contributor", description: "Created 10+ high-rated courses", earned: true },
    { icon: "⭐", title: "5-Star Mentor", description: "Maintained 5-star rating for 6 months", earned: true },
    { icon: "🔥", title: "Learning Streak", description: "45+ days consecutive learning", earned: true },
    { icon: "🎯", title: "Course Completer", description: "Completed 25+ courses", earned: true },
    { icon: "💎", title: "Premium Creator", description: "Earned $10K+ from courses", earned: false },
    { icon: "🚀", title: "Innovation Leader", description: "First to adopt new features", earned: false }
  ];

  const enrolledCourses = [
    { title: "Advanced React Patterns", progress: 85, instructor: "John Doe", image: "⚛️" },
    { title: "System Design Masterclass", progress: 62, instructor: "Jane Smith", image: "🏗️" },
    { title: "GraphQL & Apollo", progress: 40, instructor: "Mike Johnson", image: "📊" },
    { title: "Docker & Kubernetes", progress: 25, instructor: "Alex Wilson", image: "🐳" }
  ];

  const createdCourses = [
    { title: "React Hooks Deep Dive", students: 5420, rating: 4.9, revenue: "$12,340", image: "🚀" },
    { title: "JavaScript ES6+ Guide", students: 8930, rating: 4.8, revenue: "$18,720", image: "💻" },
    { title: "Node.js Backend Essentials", students: 3210, rating: 4.7, revenue: "$8,940", image: "🟢" }
  ];

  const portfolioProjects = [
    {
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and MongoDB",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "🛒",
      views: 1250,
      likes: 89,
      comments: 12
    },
    {
      title: "Task Management App",
      description: "Collaborative task management with real-time updates",
      tags: ["Vue.js", "Firebase", "Socket.io"],
      image: "✅",
      views: 890,
      likes: 67,
      comments: 8
    },
    {
      title: "Data Visualization Dashboard",
      description: "Interactive dashboard for business analytics",
      tags: ["D3.js", "Python", "Flask", "PostgreSQL"],
      image: "📈",
      views: 650,
      likes: 45,
      comments: 5
    }
  ];

  const blogPosts = [
    {
      title: "Building Scalable React Applications",
      excerpt: "Best practices for structuring large React applications with proper state management.",
      publishedAt: "2024-01-15",
      views: 3200,
      likes: 156,
      comments: 23,
      image: "📝"
    },
    {
      title: "The Future of Web Development",
      excerpt: "Exploring emerging trends and technologies that will shape web development in 2024.",
      publishedAt: "2024-01-08",
      views: 2800,
      likes: 134,
      comments: 18,
      image: "🔮"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SkillShare
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
              <Link to="/mentors" className="text-muted-foreground hover:text-foreground transition-colors">Mentors</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={async () => { await supabase.auth.signOut(); window.location.assign('/login'); }}>
                Logout
              </Button>
              <Button className="bg-gradient-primary hover:shadow-glow">Share Profile</Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-card border-border/50 sticky top-24">
              <CardHeader className="text-center">
                <div className="text-8xl mb-4">{userProfile.avatar}</div>
                <CardTitle className="text-xl">{userProfile.name}</CardTitle>
                <CardDescription className="text-base">
                  {userProfile.title} at {userProfile.company}
                </CardDescription>
                <div className="flex items-center justify-center text-sm text-muted-foreground mt-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {userProfile.location}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">{userProfile.totalPoints.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Learning Points</div>
                    <Progress value={(userProfile.totalPoints / userProfile.nextLevelPoints) * 100} className="mt-2" />
                    <div className="text-xs text-muted-foreground mt-1">Level {userProfile.level}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center text-sm">
                    <div>
                      <div className="text-lg font-bold text-accent">{userProfile.streak}</div>
                      <div className="text-xs text-muted-foreground">Day Streak</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-learning-green">4.9</div>
                      <div className="text-xs text-muted-foreground">Avg Rating</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                      <span className="text-muted-foreground">{userProfile.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-muted-foreground" />
                      <span className="text-muted-foreground">{userProfile.website}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                      <span className="text-muted-foreground">Joined {userProfile.joinedDate}</span>
                    </div>
                  </div>

                  <div className="flex justify-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Github className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Twitter className="w-4 h-4" />
                    </Button>
                  </div>

                  <Button className="w-full bg-gradient-primary">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-6 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="blog">Blog</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="space-y-6">
                  {/* Bio */}
                  <Card className="bg-gradient-card border-border/50">
                    <CardHeader>
                      <CardTitle>About</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{userProfile.bio}</p>
                    </CardContent>
                  </Card>

                  {/* Current Learning */}
                  <Card className="bg-gradient-card border-border/50">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BookOpen className="w-5 h-5 mr-2" />
                        Current Learning
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {enrolledCourses.slice(0, 3).map((course, index) => (
                          <div key={index} className="flex items-center space-x-4">
                            <div className="text-2xl">{course.image}</div>
                            <div className="flex-1">
                              <div className="font-medium">{course.title}</div>
                              <div className="text-sm text-muted-foreground">by {course.instructor}</div>
                              <Progress value={course.progress} className="mt-2 h-2" />
                              <div className="text-xs text-muted-foreground mt-1">{course.progress}% complete</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="bg-gradient-card border-border/50">
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-learning-green rounded-full"></div>
                          <span>Completed "Advanced React Patterns" lesson 8</span>
                          <span className="text-muted-foreground text-xs">2 hours ago</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-learning-blue rounded-full"></div>
                          <span>Published new blog post "Building Scalable React Applications"</span>
                          <span className="text-muted-foreground text-xs">1 day ago</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span>Earned "5-Star Mentor" achievement</span>
                          <span className="text-muted-foreground text-xs">3 days ago</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-learning-purple rounded-full"></div>
                          <span>Started mentoring session with Alex Kumar</span>
                          <span className="text-muted-foreground text-xs">5 days ago</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="courses">
                <div className="space-y-6">
                  <Tabs defaultValue="enrolled" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="enrolled">Enrolled Courses</TabsTrigger>
                      <TabsTrigger value="created">Created Courses</TabsTrigger>
                    </TabsList>

                    <TabsContent value="enrolled">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {enrolledCourses.map((course, index) => (
                          <Card key={index} className="bg-gradient-card border-border/50">
                            <CardHeader className="pb-3">
                              <div className="flex items-center space-x-3">
                                <div className="text-3xl">{course.image}</div>
                                <div>
                                  <CardTitle className="text-lg">{course.title}</CardTitle>
                                  <CardDescription>by {course.instructor}</CardDescription>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <Progress value={course.progress} className="mb-2" />
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{course.progress}% complete</span>
                                <Button size="sm" variant="outline">Continue</Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="created">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {createdCourses.map((course, index) => (
                          <Card key={index} className="bg-gradient-card border-border/50">
                            <CardHeader className="pb-3">
                              <div className="flex items-center space-x-3">
                                <div className="text-3xl">{course.image}</div>
                                <div>
                                  <CardTitle className="text-lg">{course.title}</CardTitle>
                                  <CardDescription>{course.students} students</CardDescription>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <div className="flex items-center">
                                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                                    {course.rating}
                                  </div>
                                  <div className="text-muted-foreground">Rating</div>
                                </div>
                                <div>
                                  <div className="font-semibold text-learning-green">{course.revenue}</div>
                                  <div className="text-muted-foreground">Revenue</div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </TabsContent>

              <TabsContent value="portfolio">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Portfolio Projects</h2>
                    <Button className="bg-gradient-primary">
                      <Target className="w-4 h-4 mr-2" />
                      Add Project
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {portfolioProjects.map((project, index) => (
                      <Card key={index} className="bg-gradient-card border-border/50">
                        <CardHeader>
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="text-4xl">{project.image}</div>
                            <div>
                              <CardTitle className="text-lg">{project.title}</CardTitle>
                              <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {project.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center">
                                <Eye className="w-4 h-4 mr-1" />
                                {project.views}
                              </div>
                              <div className="flex items-center">
                                <Heart className="w-4 h-4 mr-1" />
                                {project.likes}
                              </div>
                              <div className="flex items-center">
                                <MessageCircle className="w-4 h-4 mr-1" />
                                {project.comments}
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Share2 className="w-4 h-4 mr-1" />
                              Share
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="blog">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Blog Posts</h2>
                    <Button className="bg-gradient-primary">
                      <Edit className="w-4 h-4 mr-2" />
                      Write Article
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {blogPosts.map((post, index) => (
                      <Card key={index} className="bg-gradient-card border-border/50">
                        <CardHeader>
                          <div className="flex items-start space-x-4">
                            <div className="text-4xl">{post.image}</div>
                            <div className="flex-1">
                              <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                              <CardDescription className="text-base mb-3">{post.excerpt}</CardDescription>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                  <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {new Date(post.publishedAt).toLocaleDateString()}
                                  </div>
                                  <div className="flex items-center">
                                    <Eye className="w-4 h-4 mr-1" />
                                    {post.views}
                                  </div>
                                  <div className="flex items-center">
                                    <Heart className="w-4 h-4 mr-1" />
                                    {post.likes}
                                  </div>
                                  <div className="flex items-center">
                                    <MessageCircle className="w-4 h-4 mr-1" />
                                    {post.comments}
                                  </div>
                                </div>
                                <Button size="sm" variant="outline">Edit</Button>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="achievements">
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Achievements & Badges</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {achievements.map((achievement, index) => (
                      <Card key={index} className={`bg-gradient-card border-border/50 ${achievement.earned ? 'ring-2 ring-primary/20' : 'opacity-50'}`}>
                        <CardHeader className="text-center">
                          <div className="text-5xl mb-2">{achievement.icon}</div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                          {achievement.earned ? (
                            <Badge className="bg-gradient-primary text-primary-foreground">
                              <Trophy className="w-3 h-3 mr-1" />
                              Earned
                            </Badge>
                          ) : (
                            <Badge variant="outline">
                              <Target className="w-3 h-3 mr-1" />
                              In Progress
                            </Badge>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="settings">
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Profile Settings</h2>
                  
                  <Card className="bg-gradient-card border-border/50">
                    <CardHeader>
                      <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Full Name</label>
                          <Input defaultValue={userProfile.name} />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Email</label>
                          <Input defaultValue={userProfile.email} />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Phone</label>
                          <Input defaultValue={userProfile.phone} />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Website</label>
                          <Input defaultValue={userProfile.website} />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Bio</label>
                        <Textarea defaultValue={userProfile.bio} rows={4} />
                      </div>
                      <Button className="bg-gradient-primary">Save Changes</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;