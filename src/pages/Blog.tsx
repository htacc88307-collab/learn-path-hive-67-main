import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Calendar, 
  Clock, 
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Brain,
  TrendingUp,
  BookOpen,
  Users,
  Lightbulb,
  Code,
  Palette,
  Camera,
  Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  const categories = [
    { icon: Code, name: "Programming", count: 145, color: "text-learning-blue" },
    { icon: Brain, name: "AI & Tech", count: 89, color: "text-learning-purple" },
    { icon: Palette, name: "Design", count: 76, color: "text-learning-pink" },
    { icon: Briefcase, name: "Career", count: 123, color: "text-learning-green" },
    { icon: Camera, name: "Creative", count: 54, color: "text-accent" },
    { icon: Lightbulb, name: "Tips & Tricks", count: 98, color: "text-learning-orange" }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development: What to Expect in 2024",
      excerpt: "Explore the latest trends, technologies, and frameworks that will shape web development this year.",
      author: {
        name: "Sarah Chen",
        avatar: "👩‍💻",
        role: "Senior Full Stack Developer"
      },
      category: "Programming",
      publishedAt: "2024-01-15",
      readTime: "8 min read",
      views: 12500,
      likes: 248,
      comments: 42,
      image: "🚀",
      tags: ["Web Development", "JavaScript", "React", "Trends"],
      featured: true,
      trending: true
    },
    {
      id: 2,
      title: "Mastering AI Prompts: A Complete Guide for Beginners",
      excerpt: "Learn how to craft effective prompts for ChatGPT, Claude, and other AI models to get better results.",
      author: {
        name: "Dr. Alex Kumar",
        avatar: "👨‍🔬",
        role: "AI Research Scientist"
      },
      category: "AI & Tech",
      publishedAt: "2024-01-12",
      readTime: "12 min read",
      views: 8900,
      likes: 189,
      comments: 28,
      image: "🤖",
      tags: ["AI", "Prompts", "ChatGPT", "Guide"],
      featured: true,
      trending: true
    },
    {
      id: 3,
      title: "Design Systems That Scale: Building for Enterprise",
      excerpt: "How to create and maintain design systems that grow with your organization and team.",
      author: {
        name: "Emma Rodriguez",
        avatar: "👩‍🎨",
        role: "Senior UX Designer"
      },
      category: "Design",
      publishedAt: "2024-01-10",
      readTime: "6 min read",
      views: 6700,
      likes: 134,
      comments: 19,
      image: "🎨",
      tags: ["Design Systems", "UX", "Scalability"],
      featured: false,
      trending: true
    },
    {
      id: 4,
      title: "Career Pivot: From Marketing to Data Science",
      excerpt: "My personal journey of switching careers and the lessons learned along the way.",
      author: {
        name: "Michael Zhang",
        avatar: "👨‍💼",
        role: "Data Science Lead"
      },
      category: "Career",
      publishedAt: "2024-01-08",
      readTime: "10 min read",
      views: 5400,
      likes: 98,
      comments: 35,
      image: "📊",
      tags: ["Career Change", "Data Science", "Personal Story"],
      featured: false,
      trending: false
    },
    {
      id: 5,
      title: "10 Photography Tips That Will Transform Your Images",
      excerpt: "Simple techniques that can dramatically improve your photography skills overnight.",
      author: {
        name: "James Wilson",
        avatar: "📸",
        role: "Professional Photographer"
      },
      category: "Creative",
      publishedAt: "2024-01-05",
      readTime: "7 min read",
      views: 4200,
      likes: 87,
      comments: 16,
      image: "📸",
      tags: ["Photography", "Tips", "Creative"],
      featured: false,
      trending: false
    },
    {
      id: 6,
      title: "Building Your Personal Brand in Tech",
      excerpt: "Strategies for developers and designers to build a strong online presence and career.",
      author: {
        name: "Lisa Park",
        avatar: "👩‍💼",
        role: "Marketing Director"
      },
      category: "Career",
      publishedAt: "2024-01-03",
      readTime: "9 min read",
      views: 3800,
      likes: 76,
      comments: 22,
      image: "📱",
      tags: ["Personal Branding", "Career", "Tech"],
      featured: false,
      trending: false
    }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const trendingPosts = blogPosts.filter(post => post.trending);
  const allPosts = blogPosts;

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
              <Link to="/blog" className="text-primary font-medium">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">Write Article</Button>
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
              Learning Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights, tutorials, and stories from our community of learners and experts
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search articles, topics, or authors..." 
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
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="trending">Trending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Browse by Topic</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-4 text-center">
                  <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-2`} />
                  <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} articles</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Post Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="all">All Posts</TabsTrigger>
            </TabsList>
            
            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Articles</h2>
                <p className="text-muted-foreground">Hand-picked articles from our top contributors</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="trending">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Trending Now</h2>
                <p className="text-muted-foreground">Most popular articles this week</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Articles</h2>
                  <p className="text-muted-foreground">{allPosts.length} articles available</p>
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="views">Most Views</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Write for Us CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Share Your Knowledge</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Write articles, share your experiences, and help others learn. Join our community of contributors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              <BookOpen className="w-5 h-5 mr-2" />
              Write Article
            </Button>
            <Button size="lg" variant="outline">
              Contributor Guidelines
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogPostCard = ({ post }: { post: any }) => {
  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-4xl">{post.image}</div>
          <div className="flex flex-col gap-1">
            {post.featured && (
              <Badge className="bg-gradient-primary text-primary-foreground text-xs">Featured</Badge>
            )}
            {post.trending && (
              <Badge className="bg-gradient-accent text-accent-foreground text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                Trending
              </Badge>
            )}
          </div>
        </div>
        <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
        <CardTitle className="text-lg line-clamp-2 leading-tight">{post.title}</CardTitle>
        <CardDescription className="text-sm line-clamp-2">{post.excerpt}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-3 mb-4">
          <div className="text-2xl">{post.author.avatar}</div>
          <div>
            <div className="font-medium text-sm">{post.author.name}</div>
            <div className="text-xs text-muted-foreground">{post.author.role}</div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {post.tags.slice(0, 3).map((tag: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(post.publishedAt).toLocaleDateString()}
          </div>
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {post.readTime}
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              {post.views.toLocaleString()}
            </div>
            <div className="flex items-center">
              <Heart className="w-3 h-3 mr-1" />
              {post.likes}
            </div>
            <div className="flex items-center">
              <MessageCircle className="w-3 h-3 mr-1" />
              {post.comments}
            </div>
          </div>
          <Button size="sm" variant="ghost" className="h-6 px-2">
            <Share2 className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Blog;