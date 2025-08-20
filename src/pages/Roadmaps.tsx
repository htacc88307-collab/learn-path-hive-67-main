import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  Map, 
  Clock, 
  Users, 
  CheckCircle,
  Brain,
  Star,
  Target,
  BookOpen,
  Award,
  TrendingUp,
  ArrowRight,
  Play,
  Code,
  Palette,
  BarChart,
  Camera,
  Briefcase,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const Roadmaps = () => {
  const roadmaps = [
    {
      id: 1,
      title: "Full Stack Developer Career Path",
      description: "Complete journey from beginner to senior full stack developer with hands-on projects",
      category: "Programming",
      level: "Beginner to Advanced",
      duration: "12 months",
      price: 0,
      rating: 4.9,
      students: 25000,
      courses: 12,
      projects: 8,
      certificates: 3,
      image: "🚀",
      skills: ["JavaScript", "React", "Node.js", "Databases", "DevOps"],
      milestones: [
        { title: "Web Fundamentals", completed: false, progress: 0 },
        { title: "Frontend Development", completed: false, progress: 0 },
        { title: "Backend Development", completed: false, progress: 0 },
        { title: "Database Design", completed: false, progress: 0 },
        { title: "Full Stack Projects", completed: false, progress: 0 }
      ],
      featured: true,
      trending: true,
      jobRoles: ["Frontend Developer", "Backend Developer", "Full Stack Engineer"],
      avgSalary: "$85,000"
    },
    {
      id: 2,
      title: "Data Scientist Career Transition",
      description: "Transform your career into data science with practical machine learning and analytics",
      category: "Data Science",
      level: "Intermediate to Expert",
      duration: "18 months",
      price: 299,
      rating: 4.8,
      students: 18500,
      courses: 15,
      projects: 12,
      certificates: 4,
      image: "📊",
      skills: ["Python", "Statistics", "Machine Learning", "SQL", "Visualization"],
      milestones: [
        { title: "Python Fundamentals", completed: false, progress: 0 },
        { title: "Statistics & Math", completed: false, progress: 0 },
        { title: "Data Analysis", completed: false, progress: 0 },
        { title: "Machine Learning", completed: false, progress: 0 },
        { title: "Advanced ML & AI", completed: false, progress: 0 }
      ],
      featured: true,
      trending: true,
      jobRoles: ["Data Scientist", "ML Engineer", "Data Analyst"],
      avgSalary: "$110,000"
    },
    {
      id: 3,
      title: "UX/UI Designer Professional Path",
      description: "Master user experience and interface design with real client projects",
      category: "Design",
      level: "Beginner to Professional",
      duration: "8 months",
      price: 199,
      rating: 4.9,
      students: 22000,
      courses: 10,
      projects: 6,
      certificates: 2,
      image: "🎨",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems", "Usability"],
      milestones: [
        { title: "Design Principles", completed: false, progress: 0 },
        { title: "User Research", completed: false, progress: 0 },
        { title: "UI Design", completed: false, progress: 0 },
        { title: "Prototyping", completed: false, progress: 0 },
        { title: "Portfolio Creation", completed: false, progress: 0 }
      ],
      featured: false,
      trending: true,
      jobRoles: ["UX Designer", "UI Designer", "Product Designer"],
      avgSalary: "$75,000"
    },
    {
      id: 4,
      title: "AI & Machine Learning Engineer",
      description: "Become an AI specialist with deep learning, neural networks, and practical AI applications",
      category: "AI & Tech",
      level: "Advanced to Expert",
      duration: "24 months",
      price: 499,
      rating: 4.7,
      students: 12000,
      courses: 20,
      projects: 15,
      certificates: 5,
      image: "🤖",
      skills: ["Python", "TensorFlow", "PyTorch", "Neural Networks", "Computer Vision"],
      milestones: [
        { title: "ML Fundamentals", completed: false, progress: 0 },
        { title: "Deep Learning", completed: false, progress: 0 },
        { title: "Computer Vision", completed: false, progress: 0 },
        { title: "NLP & Language Models", completed: false, progress: 0 },
        { title: "AI Research Projects", completed: false, progress: 0 }
      ],
      featured: false,
      trending: false,
      jobRoles: ["AI Engineer", "ML Research Scientist", "AI Product Manager"],
      avgSalary: "$130,000"
    },
    {
      id: 5,
      title: "Digital Marketing Specialist",
      description: "Master modern digital marketing strategies, analytics, and campaign management",
      category: "Marketing",
      level: "Beginner to Advanced",
      duration: "6 months",
      price: 149,
      rating: 4.6,
      students: 16500,
      courses: 8,
      projects: 5,
      certificates: 2,
      image: "📱",
      skills: ["SEO", "PPC", "Social Media", "Analytics", "Content Marketing"],
      milestones: [
        { title: "Marketing Fundamentals", completed: false, progress: 0 },
        { title: "SEO & Content", completed: false, progress: 0 },
        { title: "Paid Advertising", completed: false, progress: 0 },
        { title: "Social Media Marketing", completed: false, progress: 0 },
        { title: "Analytics & Optimization", completed: false, progress: 0 }
      ],
      featured: false,
      trending: false,
      jobRoles: ["Digital Marketer", "SEO Specialist", "Social Media Manager"],
      avgSalary: "$55,000"
    },
    {
      id: 6,
      title: "Creative Photography Business",
      description: "Build a successful photography business from technical skills to client management",
      category: "Creative",
      level: "Beginner to Professional",
      duration: "10 months",
      price: 179,
      rating: 4.5,
      students: 8900,
      courses: 9,
      projects: 7,
      certificates: 2,
      image: "📸",
      skills: ["Photography", "Lighting", "Editing", "Business", "Client Relations"],
      milestones: [
        { title: "Camera Fundamentals", completed: false, progress: 0 },
        { title: "Composition & Lighting", completed: false, progress: 0 },
        { title: "Post-Processing", completed: false, progress: 0 },
        { title: "Portfolio Development", completed: false, progress: 0 },
        { title: "Business Setup", completed: false, progress: 0 }
      ],
      featured: false,
      trending: false,
      jobRoles: ["Portrait Photographer", "Wedding Photographer", "Commercial Photographer"],
      avgSalary: "$45,000"
    }
  ];

  const categories = [
    { icon: Code, name: "Programming", count: 8, color: "text-learning-blue" },
    { icon: BarChart, name: "Data Science", count: 5, color: "text-learning-purple" },
    { icon: Palette, name: "Design", count: 4, color: "text-learning-pink" },
    { icon: Brain, name: "AI & Tech", count: 6, color: "text-learning-green" },
    { icon: TrendingUp, name: "Marketing", count: 3, color: "text-accent" },
    { icon: Camera, name: "Creative", count: 4, color: "text-learning-orange" },
    { icon: Briefcase, name: "Business", count: 2, color: "text-learning-blue" }
  ];

  const featuredRoadmaps = roadmaps.filter(roadmap => roadmap.featured);
  const trendingRoadmaps = roadmaps.filter(roadmap => roadmap.trending);
  const allRoadmaps = roadmaps;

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
              <Link to="/roadmaps" className="text-primary font-medium">Roadmaps</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">My Progress</Button>
              <Button className="bg-gradient-primary hover:shadow-glow">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-12 bg-gradient-hero/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Career Learning Roadmaps
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Structured learning paths designed to take you from beginner to professional in your chosen field
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search career paths and learning roadmaps..." 
                  className="pl-10 h-12 bg-card border-border"
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.name} value={category.name.toLowerCase()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">3-6 months</SelectItem>
                  <SelectItem value="medium">6-12 months</SelectItem>
                  <SelectItem value="long">12+ months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Browse Career Paths</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-4 text-center">
                  <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-2`} />
                  <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} paths</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="all">All Paths</TabsTrigger>
            </TabsList>

            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Career Paths</h2>
                <p className="text-muted-foreground">Most comprehensive and popular learning roadmaps</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredRoadmaps.map((roadmap) => (
                  <RoadmapCard key={roadmap.id} roadmap={roadmap} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="trending">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Trending Now</h2>
                <p className="text-muted-foreground">Most popular career paths this month</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trendingRoadmaps.map((roadmap) => (
                  <RoadmapCard key={roadmap.id} roadmap={roadmap} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Career Paths</h2>
                  <p className="text-muted-foreground">{allRoadmaps.length} learning roadmaps available</p>
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="duration">Shortest Duration</SelectItem>
                    <SelectItem value="salary">Highest Salary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {allRoadmaps.map((roadmap) => (
                  <RoadmapCard key={roadmap.id} roadmap={roadmap} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

const RoadmapCard = ({ roadmap }: { roadmap: any }) => {
  const completedMilestones = roadmap.milestones.filter((m: any) => m.completed).length;
  const totalMilestones = roadmap.milestones.length;
  const overallProgress = (completedMilestones / totalMilestones) * 100;

  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="text-5xl">{roadmap.image}</div>
          <div className="flex flex-col gap-1">
            {roadmap.featured && (
              <Badge className="bg-gradient-primary text-primary-foreground text-xs">Featured</Badge>
            )}
            {roadmap.trending && (
              <Badge className="bg-gradient-accent text-accent-foreground text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                Trending
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{roadmap.level}</Badge>
          <Badge variant="outline">{roadmap.category}</Badge>
        </div>
        <CardTitle className="text-xl line-clamp-2">{roadmap.title}</CardTitle>
        <CardDescription className="text-sm line-clamp-2">{roadmap.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-learning-blue" />
              <span>{roadmap.duration}</span>
            </div>
            <div className="flex items-center">
              <BookOpen className="w-4 h-4 mr-2 text-learning-purple" />
              <span>{roadmap.courses} courses</span>
            </div>
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-2 text-learning-pink" />
              <span>{roadmap.projects} projects</span>
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 mr-2 text-accent" />
              <span>{roadmap.certificates} certificates</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              {roadmap.rating}
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {roadmap.students.toLocaleString()} learners
            </div>
            <div className="font-semibold text-learning-green">
              Avg: {roadmap.avgSalary}
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Learning Progress</span>
            <span className="text-muted-foreground">{completedMilestones}/{totalMilestones} milestones</span>
          </div>
          <Progress value={overallProgress} className="h-2" />
          
          <div className="space-y-2">
            {roadmap.milestones.slice(0, 3).map((milestone: any, index: number) => (
              <div key={index} className="flex items-center text-xs">
                <CheckCircle className={`w-3 h-3 mr-2 ${milestone.completed ? 'text-learning-green' : 'text-muted-foreground'}`} />
                <span className={milestone.completed ? 'line-through text-muted-foreground' : ''}>
                  {milestone.title}
                </span>
              </div>
            ))}
            {roadmap.milestones.length > 3 && (
              <div className="text-xs text-muted-foreground">
                +{roadmap.milestones.length - 3} more milestones
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-6">
          {roadmap.skills.slice(0, 4).map((skill: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {roadmap.skills.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{roadmap.skills.length - 4} more
            </Badge>
          )}
        </div>

        <div className="space-y-2 mb-6">
          <div className="text-xs font-medium">Career Opportunities:</div>
          <div className="flex flex-wrap gap-1">
            {roadmap.jobRoles.slice(0, 2).map((role: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs">
                <Briefcase className="w-3 h-3 mr-1" />
                {role}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {roadmap.price > 0 ? (
              <span className="text-2xl font-bold text-primary">${roadmap.price}</span>
            ) : (
              <span className="text-2xl font-bold text-learning-green">FREE</span>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Map className="w-4 h-4 mr-1" />
              Preview
            </Button>
            <Button size="sm" className="bg-gradient-primary">
              <Play className="w-4 h-4 mr-1" />
              Start Journey
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Roadmaps;