import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  Star, 
  Users, 
  Clock, 
  Play, 
  BookOpen,
  Brain,
  Code,
  Palette,
  TrendingUp,
  Camera,
  Music,
  Briefcase,
  Video,
  FileText,
  Award,
  Heart,
  Share2,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const categories = [
    { icon: Code, name: "Programming", count: 450, color: "text-learning-blue" },
    { icon: Brain, name: "AI & Machine Learning", count: 180, color: "text-learning-purple" },
    { icon: Palette, name: "Design", count: 230, color: "text-learning-pink" },
    { icon: TrendingUp, name: "Business", count: 320, color: "text-learning-green" },
    { icon: Camera, name: "Photography", count: 120, color: "text-accent" },
    { icon: Music, name: "Music", count: 95, color: "text-learning-orange" },
    { icon: Briefcase, name: "Career", count: 160, color: "text-learning-blue" },
    { icon: BookOpen, name: "Academic", count: 200, color: "text-learning-purple" }
  ];

  const courses = [
    {
      id: 1,
      title: "Complete React Developer Course",
      instructor: "Sarah Chen",
      category: "Programming",
      level: "Intermediate",
      duration: "12 hours",
      rating: 4.9,
      students: 12500,
      price: 129,
      originalPrice: 199,
      image: "🚀",
      skills: ["React", "JavaScript", "Redux", "Node.js"],
      description: "Master React development with hands-on projects and real-world applications.",
      featured: true,
      lessons: 45,
      certificates: 3,
      projectsIncluded: 8,
      prerequisites: ["Basic HTML/CSS", "JavaScript fundamentals"],
      whatYouLearn: [
        "Build full-stack React applications",
        "State management with Redux",
        "Modern React hooks and patterns",
        "Testing React applications",
        "Deployment and optimization"
      ],
      instructorImage: "/api/placeholder/64/64",
      instructorBio: "Senior Frontend Developer at Meta with 8+ years experience"
    },
    {
      id: 2,
      title: "AI & Machine Learning Fundamentals",
      instructor: "Dr. Alex Kumar",
      category: "AI & Machine Learning",
      level: "Advanced",
      duration: "20 hours",
      rating: 4.8,
      students: 8900,
      price: 179,
      originalPrice: 259,
      image: "🤖",
      skills: ["Python", "TensorFlow", "Neural Networks", "Data Science"],
      description: "Comprehensive introduction to AI and ML concepts with practical implementations.",
      featured: true,
      lessons: 62,
      certificates: 2,
      projectsIncluded: 12,
      prerequisites: ["Python basics", "Math fundamentals"],
      whatYouLearn: [
        "Machine Learning algorithms",
        "Deep Learning with TensorFlow",
        "Computer Vision applications",
        "Natural Language Processing",
        "Model deployment strategies"
      ],
      instructorImage: "/api/placeholder/64/64",
      instructorBio: "AI Research Scientist with PhD in Machine Learning"
    },
    {
      id: 3,
      title: "UX Design Mastery",
      instructor: "Emma Rodriguez",
      category: "Design",
      level: "Beginner",
      duration: "8 hours",
      rating: 4.9,
      students: 15600,
      price: 99,
      originalPrice: 149,
      image: "🎨",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      description: "Learn user experience design from scratch with industry best practices.",
      featured: false
    },
    {
      id: 4,
      title: "Data Science Bootcamp",
      instructor: "Michael Zhang",
      category: "Programming",
      level: "Intermediate",
      duration: "15 hours",
      rating: 4.7,
      students: 6700,
      price: 149,
      originalPrice: 199,
      image: "📊",
      skills: ["Python", "Pandas", "SQL", "Visualization"],
      description: "Complete data science pipeline from collection to insights.",
      featured: false
    },
    {
      id: 5,
      title: "Digital Marketing Strategy",
      instructor: "Lisa Park",
      category: "Business",
      level: "Beginner",
      duration: "10 hours",
      rating: 4.6,
      students: 9200,
      price: 89,
      originalPrice: 129,
      image: "📱",
      skills: ["SEO", "Social Media", "Analytics", "Content Marketing"],
      description: "Build effective digital marketing campaigns that convert.",
      featured: false
    },
    {
      id: 6,
      title: "Portrait Photography Masterclass",
      instructor: "James Wilson",
      category: "Photography",
      level: "Intermediate",
      duration: "6 hours",
      rating: 4.8,
      students: 4300,
      price: 79,
      originalPrice: 119,
      image: "📸",
      skills: ["Lighting", "Composition", "Editing", "Client Relations"],
      description: "Create stunning portraits with professional techniques.",
      featured: false
    }
  ];

  const featuredCourses = courses.filter(course => course.featured);
  const allCourses = courses;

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
              <Link to="/courses" className="text-primary font-medium">Courses</Link>
              <Link to="/mentors" className="text-muted-foreground hover:text-foreground transition-colors">Mentors</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/create-course">
                <Button variant="outline" className="hover:bg-gradient-primary hover:text-primary-foreground transition-all">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Course
                </Button>
              </Link>
              <Button variant="outline">Sign In</Button>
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
              Discover Your Next Skill
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore thousands of courses from beginner to advanced level
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search courses, skills, or instructors..." 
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
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="lg" className="md:w-auto">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-elegant hover:scale-105 transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-2 group-hover:scale-110 transition-transform duration-300`} />
                  <h3 className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} courses</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="all">All Courses</TabsTrigger>
              <TabsTrigger value="free">Free</TabsTrigger>
            </TabsList>
            
            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Courses</h2>
                <p className="text-muted-foreground">Hand-picked courses recommended by our experts</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} onCourseClick={setSelectedCourse} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Courses</h2>
                  <p className="text-muted-foreground">{allCourses.length} courses available</p>
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allCourses.map((course) => (
                  <CourseCard key={course.id} course={course} onCourseClick={setSelectedCourse} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="free">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Free Courses</h2>
                <p className="text-muted-foreground">Start learning without any cost</p>
              </div>
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">We're working on adding free courses to our platform.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Course Detail Modal */}
      <Dialog open={!!selectedCourse} onOpenChange={() => setSelectedCourse(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-card border-border">
          {selectedCourse && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-6xl">{selectedCourse.image}</div>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl mb-2">{selectedCourse.title}</DialogTitle>
                    <DialogDescription className="text-base mb-4">
                      {selectedCourse.description}
                    </DialogDescription>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        {selectedCourse.rating} ({selectedCourse.students.toLocaleString()} students)
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {selectedCourse.duration}
                      </div>
                      <Badge>{selectedCourse.level}</Badge>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {/* What You'll Learn */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">What you'll learn</h3>
                    <ul className="space-y-2">
                      {selectedCourse.whatYouLearn?.map((item: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-gradient-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prerequisites */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Prerequisites</h3>
                    <ul className="space-y-2">
                      {selectedCourse.prerequisites?.map((item: string, index: number) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Skills you'll gain</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.skills.map((skill: string, index: number) => (
                        <Badge key={index} variant="secondary" className="bg-gradient-primary/10">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Instructor */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Instructor</h3>
                    <div className="flex items-start gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={selectedCourse.instructorImage} />
                        <AvatarFallback>{selectedCourse.instructor.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{selectedCourse.instructor}</h4>
                        <p className="text-sm text-muted-foreground">{selectedCourse.instructorBio}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Course Preview Card */}
                  <Card className="bg-gradient-card border-border/50">
                    <CardContent className="p-6">
                      <div className="text-center mb-4">
                        <div className="text-3xl font-bold text-primary mb-1">
                          ${selectedCourse.price}
                        </div>
                        {selectedCourse.originalPrice && (
                          <div className="text-sm text-muted-foreground line-through">
                            ${selectedCourse.originalPrice}
                          </div>
                        )}
                      </div>
                      
                      <Button className="w-full bg-gradient-primary hover:shadow-glow mb-4">
                        <Play className="w-4 h-4 mr-2" />
                        Enroll Now
                      </Button>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            Lessons
                          </span>
                          <span>{selectedCourse.lessons || 'N/A'}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Projects
                          </span>
                          <span>{selectedCourse.projectsIncluded || 'N/A'}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            Certificates
                          </span>
                          <span>{selectedCourse.certificates || 'N/A'}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

const CourseCard = ({ course, onCourseClick }: { course: any; onCourseClick: (course: any) => void }) => {
  return (
    <Card 
      className="bg-gradient-card border-border/50 hover:shadow-elegant hover:scale-105 transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
      onClick={() => onCourseClick(course)}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{course.image}</div>
          {course.featured && (
            <Badge className="bg-gradient-primary text-primary-foreground animate-pulse">Featured</Badge>
          )}
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{course.level}</Badge>
          <Badge variant="outline">{course.category}</Badge>
        </div>
        <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">{course.title}</CardTitle>
        <CardDescription className="text-sm">by {course.instructor}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{course.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {course.skills.slice(0, 3).map((skill: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {course.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{course.skills.length - 3} more
            </Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-500 mr-1" />
            {course.rating}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {course.students.toLocaleString()}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">${course.price}</span>
            {course.originalPrice && (
              <span className="text-sm text-muted-foreground line-through ml-2">
                ${course.originalPrice}
              </span>
            )}
          </div>
          <Button size="sm" className="bg-gradient-primary hover:shadow-glow group-hover:scale-105 transition-all">
            <Play className="w-4 h-4 mr-1" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Courses;