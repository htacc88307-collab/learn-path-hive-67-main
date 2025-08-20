import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Star, 
  Users, 
  Clock, 
  Calendar,
  Brain,
  MessageSquare,
  Video,
  Award,
  Globe,
  MapPin,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const Mentors = () => {
  const mentors = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Full Stack Developer",
      company: "Google",
      expertise: ["React", "Node.js", "Python", "System Design"],
      rating: 4.9,
      sessions: 450,
      students: 1200,
      hourlyRate: 120,
      location: "San Francisco, CA",
      languages: ["English", "Mandarin"],
      image: "👩‍💻",
      bio: "10+ years building scalable web applications. Passionate about mentoring developers and sharing knowledge.",
      availability: "Mon-Fri, 9AM-6PM PST",
      featured: true,
      responseTime: "< 1 hour",
      specialties: ["Career Guidance", "Technical Skills", "Interview Prep"]
    },
    {
      id: 2,
      name: "Dr. Alex Kumar",
      title: "AI Research Scientist",
      company: "OpenAI",
      expertise: ["Machine Learning", "Deep Learning", "Python", "TensorFlow"],
      rating: 4.8,
      sessions: 320,
      students: 800,
      hourlyRate: 150,
      location: "New York, NY",
      languages: ["English", "Hindi"],
      image: "👨‍🔬",
      bio: "PhD in AI with 8 years of experience in ML research and practical applications.",
      availability: "Tue-Thu, 2PM-8PM EST",
      featured: true,
      responseTime: "< 2 hours",
      specialties: ["Research Guidance", "Technical Skills", "Academic Support"]
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      title: "Senior UX Designer",
      company: "Apple",
      expertise: ["UX Design", "Figma", "User Research", "Design Systems"],
      rating: 4.9,
      sessions: 580,
      students: 1500,
      hourlyRate: 100,
      location: "Austin, TX",
      languages: ["English", "Spanish"],
      image: "👩‍🎨",
      bio: "Award-winning designer with expertise in mobile and web experiences for Fortune 500 companies.",
      availability: "Mon-Wed, 10AM-4PM CST",
      featured: true,
      responseTime: "< 30 minutes",
      specialties: ["Portfolio Review", "Design Skills", "Career Transition"]
    },
    {
      id: 4,
      name: "Michael Zhang",
      title: "Data Science Lead",
      company: "Netflix",
      expertise: ["Data Science", "Python", "SQL", "Machine Learning"],
      rating: 4.7,
      sessions: 280,
      students: 650,
      hourlyRate: 110,
      location: "Los Angeles, CA",
      languages: ["English", "Mandarin"],
      image: "👨‍💼",
      bio: "Leading data initiatives at Netflix with focus on recommendation systems and analytics.",
      availability: "Weekends, 10AM-6PM PST",
      featured: false,
      responseTime: "< 4 hours",
      specialties: ["Data Projects", "Technical Skills", "Industry Insights"]
    },
    {
      id: 5,
      name: "Lisa Park",
      title: "Digital Marketing Director",
      company: "Shopify",
      expertise: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"],
      rating: 4.6,
      sessions: 420,
      students: 950,
      hourlyRate: 85,
      location: "Toronto, Canada",
      languages: ["English", "Korean"],
      image: "👩‍💼",
      bio: "10+ years in digital marketing helping brands grow their online presence and revenue.",
      availability: "Mon-Fri, 1PM-7PM EST",
      featured: false,
      responseTime: "< 3 hours",
      specialties: ["Marketing Strategy", "Business Growth", "Skill Development"]
    },
    {
      id: 6,
      name: "James Wilson",
      title: "Professional Photographer",
      company: "Freelance",
      expertise: ["Photography", "Lightroom", "Photoshop", "Business"],
      rating: 4.8,
      sessions: 200,
      students: 400,
      hourlyRate: 75,
      location: "London, UK",
      languages: ["English"],
      image: "📸",
      bio: "Award-winning photographer specializing in portraits and commercial work. Teaching photography for 5+ years.",
      availability: "Flexible hours, GMT",
      featured: false,
      responseTime: "< 6 hours",
      specialties: ["Creative Skills", "Business Setup", "Technical Skills"]
    }
  ];

  const featuredMentors = mentors.filter(mentor => mentor.featured);
  const allMentors = mentors;

  const specialties = [
    "Career Guidance",
    "Technical Skills", 
    "Interview Prep",
    "Portfolio Review",
    "Business Growth",
    "Creative Skills",
    "Academic Support"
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
              <Link to="/mentors" className="text-primary font-medium">Mentors</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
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
              Connect with Expert Mentors
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get personalized guidance from industry professionals and accelerate your learning journey
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search mentors by name, skill, or company..." 
                  className="pl-10 h-12 bg-card border-border"
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Expertise" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="programming">Programming</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="data-science">Data Science</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="photography">Photography</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12 bg-card border-border">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-50">$0 - $50/hr</SelectItem>
                  <SelectItem value="50-100">$50 - $100/hr</SelectItem>
                  <SelectItem value="100-150">$100 - $150/hr</SelectItem>
                  <SelectItem value="150+">$150+/hr</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Specialty Filters */}
            <div className="flex flex-wrap gap-2">
              {specialties.map((specialty) => (
                <Badge key={specialty} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mentor Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="all">All Mentors</TabsTrigger>
              <TabsTrigger value="available">Available Now</TabsTrigger>
            </TabsList>
            
            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Mentors</h2>
                <p className="text-muted-foreground">Top-rated mentors recommended by our community</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredMentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Mentors</h2>
                  <p className="text-muted-foreground">{allMentors.length} mentors available</p>
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="sessions">Most Sessions</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="response">Fastest Response</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allMentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="available">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Available Now</h2>
                <p className="text-muted-foreground">Mentors ready for immediate sessions</p>
              </div>
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Mentors Available Right Now</h3>
                <p className="text-muted-foreground mb-4">Check back later or schedule a session with any mentor</p>
                <Button variant="outline">View All Mentors</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How Mentoring Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Simple steps to connect with mentors and accelerate your learning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Find Your Mentor</h3>
              <p className="text-muted-foreground">Browse mentors by expertise, experience, and reviews to find the perfect match</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Book a Session</h3>
              <p className="text-muted-foreground">Schedule 1-on-1 sessions at times that work for both you and your mentor</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-learning rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Learn & Grow</h3>
              <p className="text-muted-foreground">Have productive sessions with screen sharing, recordings, and follow-up resources</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const MentorCard = ({ mentor }: { mentor: any }) => {
  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="text-5xl">{mentor.image}</div>
          <div className="text-right">
            {mentor.featured && (
              <Badge className="bg-gradient-primary text-primary-foreground mb-2">Featured</Badge>
            )}
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="w-3 h-3 mr-1" />
              {mentor.responseTime}
            </div>
          </div>
        </div>
        <CardTitle className="text-xl">{mentor.name}</CardTitle>
        <CardDescription className="text-base">
          {mentor.title} at {mentor.company}
        </CardDescription>
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <MapPin className="w-4 h-4 mr-1" />
          {mentor.location}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{mentor.bio}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {mentor.expertise.slice(0, 3).map((skill: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {mentor.expertise.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{mentor.expertise.length - 3} more
            </Badge>
          )}
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-4 text-center text-sm">
          <div>
            <div className="flex items-center justify-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              {mentor.rating}
            </div>
            <div className="text-xs text-muted-foreground">Rating</div>
          </div>
          <div>
            <div className="flex items-center justify-center">
              <Users className="w-4 h-4 mr-1" />
              {mentor.sessions}
            </div>
            <div className="text-xs text-muted-foreground">Sessions</div>
          </div>
          <div>
            <div className="flex items-center justify-center">
              <Award className="w-4 h-4 mr-1" />
              {mentor.students}
            </div>
            <div className="text-xs text-muted-foreground">Students</div>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex flex-wrap gap-1">
            {mentor.specialties.map((specialty: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {specialty}
              </Badge>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            Languages: {mentor.languages.join(", ")}
          </div>
          <div className="text-xs text-muted-foreground">
            {mentor.availability}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <DollarSign className="w-4 h-4 text-primary mr-1" />
            <span className="text-xl font-bold text-primary">${mentor.hourlyRate}</span>
            <span className="text-sm text-muted-foreground">/hour</span>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <MessageSquare className="w-4 h-4 mr-1" />
              Chat
            </Button>
            <Button size="sm" className="bg-gradient-primary">
              <Video className="w-4 h-4 mr-1" />
              Book
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Mentors;