import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { 
  Search, 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Video,
  Brain,
  Star,
  MapPin,
  Bell,
  Plus,
  Filter,
  Zap,
  Globe,
  BookOpen,
  User
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const LiveClasses = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const upcomingClasses = [
    {
      id: 1,
      title: "React Hooks Deep Dive",
      instructor: "Sarah Chen",
      instructorAvatar: "👩‍💻",
      date: "2024-01-20",
      time: "2:00 PM PST",
      duration: "90 minutes",
      capacity: 50,
      enrolled: 38,
      price: 49,
      level: "Intermediate",
      category: "Programming",
      description: "Master React Hooks with practical examples and best practices.",
      features: ["Live Q&A", "Recording Access", "Code Repository"],
      rating: 4.9,
      language: "English",
      timezone: "PST",
      waitlist: 5,
      image: "🚀"
    },
    {
      id: 2,
      title: "AI Prompt Engineering Workshop",
      instructor: "Dr. Alex Kumar",
      instructorAvatar: "👨‍🔬",
      date: "2024-01-21",
      time: "10:00 AM EST",
      duration: "2 hours",
      capacity: 30,
      enrolled: 30,
      price: 79,
      level: "Beginner",
      category: "AI & Tech",
      description: "Learn to craft effective prompts for better AI interactions.",
      features: ["Hands-on Practice", "Template Library", "1-on-1 Feedback"],
      rating: 4.8,
      language: "English",
      timezone: "EST",
      waitlist: 12,
      image: "🤖"
    },
    {
      id: 3,
      title: "UX Design Critique Session",
      instructor: "Emma Rodriguez",
      instructorAvatar: "👩‍🎨",
      date: "2024-01-22",
      time: "4:00 PM CST",
      duration: "60 minutes",
      capacity: 25,
      enrolled: 19,
      price: 35,
      level: "All Levels",
      category: "Design",
      description: "Get feedback on your designs from industry professionals.",
      features: ["Portfolio Review", "Design Feedback", "Career Advice"],
      rating: 4.9,
      language: "English",
      timezone: "CST",
      waitlist: 0,
      image: "🎨"
    },
    {
      id: 4,
      title: "Data Science Career Panel",
      instructor: "Michael Zhang",
      instructorAvatar: "👨‍💼",
      date: "2024-01-23",
      time: "6:00 PM PST",
      duration: "75 minutes",
      capacity: 100,
      enrolled: 87,
      price: 0,
      level: "All Levels",
      category: "Career",
      description: "Panel discussion with data science professionals about career paths.",
      features: ["Industry Insights", "Q&A Session", "Networking"],
      rating: 4.7,
      language: "English",
      timezone: "PST",
      waitlist: 3,
      image: "📊"
    },
    {
      id: 5,
      title: "Photography Lighting Masterclass",
      instructor: "James Wilson",
      instructorAvatar: "📸",
      date: "2024-01-24",
      time: "11:00 AM GMT",
      duration: "2.5 hours",
      capacity: 20,
      enrolled: 16,
      price: 65,
      level: "Intermediate",
      category: "Creative",
      description: "Master natural and artificial lighting for stunning portraits.",
      features: ["Live Demo", "Equipment Guide", "Editing Tips"],
      rating: 4.8,
      language: "English",
      timezone: "GMT",
      waitlist: 0,
      image: "📸"
    },
    {
      id: 6,
      title: "Digital Marketing Trends 2024",
      instructor: "Lisa Park",
      instructorAvatar: "👩‍💼",
      date: "2024-01-25",
      time: "1:00 PM EST",
      duration: "90 minutes",
      capacity: 75,
      enrolled: 52,
      price: 45,
      level: "Intermediate",
      category: "Marketing",
      description: "Explore the latest digital marketing strategies and tools.",
      features: ["Case Studies", "Tool Demos", "Strategy Templates"],
      rating: 4.6,
      language: "English",
      timezone: "EST",
      waitlist: 0,
      image: "📱"
    }
  ];

  const categories = [
    "All Categories",
    "Programming",
    "AI & Tech", 
    "Design",
    "Career",
    "Creative",
    "Marketing"
  ];

  const timeZones = [
    "All Timezones",
    "PST",
    "EST", 
    "CST",
    "GMT"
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
              <Link to="/live-classes" className="text-primary font-medium">Live Classes</Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
              <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <Bell className="w-4 h-4 mr-2" />
                Reminders
              </Button>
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
              Live Classes & Events
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join interactive live sessions with expert instructors and fellow learners
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search live classes, topics, or instructors..." 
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
                  <SelectValue placeholder="Timezone" />
                </SelectTrigger>
                <SelectContent>
                  {timeZones.map((timezone) => (
                    <SelectItem key={timezone} value={timezone.toLowerCase()}>
                      {timezone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="lg" className="md:w-auto">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-card border-border/50 sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border-none"
                />
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Today's Classes</span>
                    <Badge variant="secondary">3</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">This Week</span>
                    <Badge variant="secondary">12</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Free Classes</span>
                    <Badge className="bg-gradient-primary text-primary-foreground">4</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="upcoming" className="w-full">
              <div className="flex items-center justify-between mb-6">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="today">Today</TabsTrigger>
                  <TabsTrigger value="registered">My Classes</TabsTrigger>
                </TabsList>
                <Button className="bg-gradient-primary hover:shadow-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  Host Class
                </Button>
              </div>

              <TabsContent value="upcoming">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">Upcoming Live Classes</h2>
                  <p className="text-muted-foreground">Join interactive sessions with expert instructors</p>
                </div>
                <div className="space-y-6">
                  {upcomingClasses.map((liveClass) => (
                    <LiveClassCard key={liveClass.id} liveClass={liveClass} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="today">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">Today's Classes</h2>
                  <p className="text-muted-foreground">Don't miss today's live sessions</p>
                </div>
                <div className="text-center py-12">
                  <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Classes Today</h3>
                  <p className="text-muted-foreground mb-4">Check upcoming classes or browse our course catalog</p>
                  <Button variant="outline">Browse Courses</Button>
                </div>
              </TabsContent>

              <TabsContent value="registered">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">My Registered Classes</h2>
                  <p className="text-muted-foreground">Classes you've signed up for</p>
                </div>
                <div className="text-center py-12">
                  <CalendarIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Registered Classes</h3>
                  <p className="text-muted-foreground mb-4">Start learning by joining upcoming live classes</p>
                  <Button className="bg-gradient-primary">Browse Classes</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

const LiveClassCard = ({ liveClass }: { liveClass: any }) => {
  const isWaitlist = liveClass.enrolled >= liveClass.capacity;
  const spotsLeft = liveClass.capacity - liveClass.enrolled;

  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-5xl">{liveClass.image}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{liveClass.level}</Badge>
                <Badge variant="outline">{liveClass.category}</Badge>
                {liveClass.price === 0 && (
                  <Badge className="bg-gradient-primary text-primary-foreground">FREE</Badge>
                )}
                {isWaitlist && (
                  <Badge variant="destructive">Waitlist</Badge>
                )}
              </div>
              <CardTitle className="text-xl mb-2">{liveClass.title}</CardTitle>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="text-2xl">{liveClass.instructorAvatar}</div>
                <span>{liveClass.instructor}</span>
                <span>•</span>
                <div className="flex items-center">
                  <Star className="w-3 h-3 text-yellow-500 mr-1" />
                  {liveClass.rating}
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            {liveClass.price > 0 ? (
              <div className="text-2xl font-bold text-primary">${liveClass.price}</div>
            ) : (
              <div className="text-2xl font-bold text-learning-green">FREE</div>
            )}
            <div className="text-xs text-muted-foreground">per person</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{liveClass.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="flex items-center text-sm">
            <CalendarIcon className="w-4 h-4 mr-2 text-learning-blue" />
            <span>{new Date(liveClass.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center text-sm">
            <Clock className="w-4 h-4 mr-2 text-learning-purple" />
            <span>{liveClass.time} ({liveClass.timezone})</span>
          </div>
          <div className="flex items-center text-sm">
            <Video className="w-4 h-4 mr-2 text-learning-pink" />
            <span>{liveClass.duration}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {liveClass.features.map((feature: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              <Zap className="w-3 h-3 mr-1" />
              {feature}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>{liveClass.enrolled}/{liveClass.capacity} enrolled</span>
            </div>
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-1" />
              <span>{liveClass.language}</span>
            </div>
          </div>
          {!isWaitlist && spotsLeft <= 5 && (
            <Badge variant="destructive" className="text-xs">
              Only {spotsLeft} spots left!
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-1" />
              Remind Me
            </Button>
            <Button variant="outline" size="sm">
              <User className="w-4 h-4 mr-1" />
              Instructor
            </Button>
          </div>
          {isWaitlist ? (
            <Button variant="outline" className="text-accent border-accent hover:bg-accent/10">
              Join Waitlist ({liveClass.waitlist})
            </Button>
          ) : (
            <Button className="bg-gradient-primary hover:shadow-glow">
              <Video className="w-4 h-4 mr-1" />
              Register Now
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default LiveClasses;