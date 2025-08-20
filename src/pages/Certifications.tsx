import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  Award, 
  Clock, 
  Users, 
  CheckCircle,
  Brain,
  Star,
  Trophy,
  Target,
  BookOpen,
  FileText,
  Shield,
  Download,
  Eye,
  Calendar,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: "Full Stack Web Developer",
      provider: "SkillShare",
      category: "Programming",
      level: "Professional",
      duration: "40 hours",
      price: 299,
      originalPrice: 399,
      rating: 4.9,
      students: 12500,
      passingScore: 80,
      attempts: 3,
      validity: "2 years",
      image: "🏆",
      description: "Comprehensive certification covering modern web development technologies and best practices.",
      skills: ["React", "Node.js", "JavaScript", "Database Design", "API Development"],
      requirements: ["Complete 5 prerequisite courses", "6 months coding experience"],
      benefits: ["Industry Recognition", "LinkedIn Badge", "Career Support", "Alumni Network"],
      modules: 12,
      questions: 100,
      timeLimit: "3 hours",
      featured: true,
      verified: true
    },
    {
      id: 2,
      title: "AI & Machine Learning Specialist",
      provider: "SkillShare",
      category: "AI & Tech",
      level: "Expert",
      duration: "60 hours",
      price: 449,
      originalPrice: 599,
      rating: 4.8,
      students: 8900,
      passingScore: 85,
      attempts: 2,
      validity: "3 years",
      image: "🤖",
      description: "Advanced certification in artificial intelligence and machine learning technologies.",
      skills: ["Python", "TensorFlow", "PyTorch", "Neural Networks", "Deep Learning"],
      requirements: ["Bachelor's degree or equivalent", "Python programming experience"],
      benefits: ["Global Recognition", "Salary Boost", "Job Placement", "Mentorship"],
      modules: 15,
      questions: 120,
      timeLimit: "4 hours",
      featured: true,
      verified: true
    },
    {
      id: 3,
      title: "UX Design Professional",
      provider: "SkillShare",
      category: "Design",
      level: "Professional",
      duration: "30 hours",
      price: 199,
      originalPrice: 299,
      rating: 4.9,
      students: 15600,
      passingScore: 75,
      attempts: 3,
      validity: "2 years",
      image: "🎨",
      description: "Professional certification in user experience design principles and practices.",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems", "Usability Testing"],
      requirements: ["Complete UX fundamentals course", "Portfolio project"],
      benefits: ["Portfolio Review", "Industry Badge", "Career Guidance", "Job Board Access"],
      modules: 8,
      questions: 80,
      timeLimit: "2.5 hours",
      featured: false,
      verified: true
    },
    {
      id: 4,
      title: "Data Science Associate",
      provider: "SkillShare",
      category: "Data Science",
      level: "Associate",
      duration: "35 hours",
      price: 249,
      originalPrice: 349,
      rating: 4.7,
      students: 6700,
      passingScore: 80,
      attempts: 3,
      validity: "2 years",
      image: "📊",
      description: "Entry-level certification for aspiring data scientists and analysts.",
      skills: ["Python", "SQL", "Statistics", "Data Visualization", "Machine Learning Basics"],
      requirements: ["Basic mathematics knowledge", "Complete intro courses"],
      benefits: ["Entry-Level Jobs", "Skill Validation", "Project Portfolio", "Community Access"],
      modules: 10,
      questions: 90,
      timeLimit: "3 hours",
      featured: false,
      verified: true
    },
    {
      id: 5,
      title: "Digital Marketing Expert",
      provider: "SkillShare",
      category: "Marketing",
      level: "Expert",
      duration: "25 hours",
      price: 179,
      originalPrice: 249,
      rating: 4.6,
      students: 9200,
      passingScore: 75,
      attempts: 3,
      validity: "18 months",
      image: "📱",
      description: "Comprehensive certification in modern digital marketing strategies and tools.",
      skills: ["SEO", "PPC", "Social Media", "Email Marketing", "Analytics", "Content Strategy"],
      requirements: ["Marketing fundamentals knowledge", "Campaign project"],
      benefits: ["Marketing Toolkit", "Certification Badge", "Client Acquisition", "Networking"],
      modules: 9,
      questions: 75,
      timeLimit: "2 hours",
      featured: false,
      verified: true
    },
    {
      id: 6,
      title: "Cybersecurity Fundamentals",
      provider: "SkillShare",
      category: "Security",
      level: "Beginner",
      duration: "20 hours",
      price: 129,
      originalPrice: 179,
      rating: 4.5,
      students: 5400,
      passingScore: 70,
      attempts: 4,
      validity: "1 year",
      image: "🔒",
      description: "Essential cybersecurity knowledge for IT professionals and enthusiasts.",
      skills: ["Network Security", "Encryption", "Risk Assessment", "Incident Response"],
      requirements: ["Basic IT knowledge", "Complete security awareness course"],
      benefits: ["Security Badge", "Job Preparation", "Best Practices", "Updates"],
      modules: 6,
      questions: 60,
      timeLimit: "2 hours",
      featured: false,
      verified: false
    }
  ];

  const categories = [
    "All Categories",
    "Programming",
    "AI & Tech",
    "Design", 
    "Data Science",
    "Marketing",
    "Security"
  ];

  const levels = [
    "All Levels",
    "Beginner",
    "Associate", 
    "Professional",
    "Expert"
  ];

  const featuredCertifications = certifications.filter(cert => cert.featured);
  const verifiedCertifications = certifications.filter(cert => cert.verified);
  const allCertifications = certifications;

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
              <Link to="/certifications" className="text-primary font-medium">Certifications</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">My Certificates</Button>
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
              Professional Certifications
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Earn industry-recognized certifications to validate your skills and advance your career
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search certifications by skill or topic..." 
                  className="pl-10 h-12 bg-card border-border"
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category.toLowerCase()}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level.toLowerCase()}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="verified">Verified</TabsTrigger>
              <TabsTrigger value="all">All Certs</TabsTrigger>
            </TabsList>

            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Certifications</h2>
                <p className="text-muted-foreground">Most popular and industry-recognized certifications</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredCertifications.map((cert) => (
                  <CertificationCard key={cert.id} certification={cert} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="verified">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Verified Certifications</h2>
                <p className="text-muted-foreground">Industry-recognized and accredited certifications</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {verifiedCertifications.map((cert) => (
                  <CertificationCard key={cert.id} certification={cert} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Certifications</h2>
                  <p className="text-muted-foreground">{allCertifications.length} certifications available</p>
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
                {allCertifications.map((cert) => (
                  <CertificationCard key={cert.id} certification={cert} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Get Certified?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our certifications provide tangible career benefits and industry recognition
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Industry Recognition</h3>
              <p className="text-muted-foreground text-sm">Certifications recognized by top employers worldwide</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Career Advancement</h3>
              <p className="text-muted-foreground text-sm">Boost your resume and unlock new opportunities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-learning rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Skill Validation</h3>
              <p className="text-muted-foreground text-sm">Prove your expertise with rigorous assessments</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Professional Network</h3>
              <p className="text-muted-foreground text-sm">Connect with certified professionals globally</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CertificationCard = ({ certification }: { certification: any }) => {
  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-4xl">{certification.image}</div>
          <div className="flex flex-col gap-1">
            {certification.featured && (
              <Badge className="bg-gradient-primary text-primary-foreground text-xs">Featured</Badge>
            )}
            {certification.verified && (
              <Badge className="bg-gradient-accent text-accent-foreground text-xs">
                <Shield className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{certification.level}</Badge>
          <Badge variant="outline">{certification.category}</Badge>
        </div>
        <CardTitle className="text-lg line-clamp-2">{certification.title}</CardTitle>
        <CardDescription className="text-sm">by {certification.provider}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{certification.description}</p>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-learning-blue" />
              <span>Duration: {certification.duration}</span>
            </div>
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-1 text-yellow-500" />
              {certification.rating}
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <FileText className="w-4 h-4 mr-2 text-learning-purple" />
              <span>{certification.questions} questions</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1 text-learning-green" />
              {certification.students.toLocaleString()}
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-2 text-accent" />
              <span>{certification.passingScore}% to pass</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 text-learning-orange" />
              Valid {certification.validity}
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {certification.skills.slice(0, 3).map((skill: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {certification.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{certification.skills.length - 3} more
            </Badge>
          )}
        </div>

        <div className="space-y-2 mb-4">
          <div className="text-xs text-muted-foreground">Key Benefits:</div>
          <div className="flex flex-wrap gap-1">
            {certification.benefits.slice(0, 2).map((benefit: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs">
                <CheckCircle className="w-3 h-3 mr-1" />
                {benefit}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">${certification.price}</span>
            {certification.originalPrice && (
              <span className="text-sm text-muted-foreground line-through ml-2">
                ${certification.originalPrice}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Eye className="w-4 h-4 mr-1" />
              Details
            </Button>
            <Button size="sm" className="bg-gradient-primary">
              <Award className="w-4 h-4 mr-1" />
              Enroll
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Certifications;