import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Medal, 
  Star, 
  TrendingUp, 
  Clock, 
  Target,
  Brain,
  Zap,
  Award,
  Crown,
  Flame
} from "lucide-react";
import { Link } from "react-router-dom";

const Leaderboard = () => {
  const weeklyLeaders = [
    {
      rank: 1,
      name: "Alex Chen",
      avatar: "👨‍💻",
      points: 2850,
      streak: 12,
      coursesCompleted: 3,
      hoursLearned: 24,
      badge: "🥇",
      level: "Expert",
      trend: "+145"
    },
    {
      rank: 2,
      name: "Maria Rodriguez",
      avatar: "👩‍🎨",
      points: 2640,
      streak: 8,
      coursesCompleted: 2,
      hoursLearned: 18,
      badge: "🥈",
      level: "Advanced",
      trend: "+98"
    },
    {
      rank: 3,
      name: "David Kim",
      avatar: "👨‍🔬",
      points: 2480,
      streak: 15,
      coursesCompleted: 4,
      hoursLearned: 22,
      badge: "🥉",
      level: "Expert",
      trend: "+87"
    },
    {
      rank: 4,
      name: "Sarah Johnson",
      avatar: "👩‍💼",
      points: 2320,
      streak: 6,
      coursesCompleted: 2,
      hoursLearned: 16,
      badge: "⭐",
      level: "Advanced",
      trend: "+76"
    },
    {
      rank: 5,
      name: "Michael Zhang",
      avatar: "👨‍🎓",
      points: 2180,
      streak: 9,
      coursesCompleted: 3,
      hoursLearned: 20,
      badge: "⭐",
      level: "Advanced",
      trend: "+65"
    }
  ];

  const monthlyLeaders = [
    {
      rank: 1,
      name: "Emma Wilson",
      avatar: "👩‍🚀",
      points: 12850,
      streak: 28,
      coursesCompleted: 8,
      hoursLearned: 96,
      badge: "👑",
      level: "Master",
      trend: "+890"
    },
    {
      rank: 2,
      name: "James Park",
      avatar: "👨‍🎯",
      points: 11640,
      streak: 22,
      coursesCompleted: 7,
      hoursLearned: 84,
      badge: "🏆",
      level: "Expert",
      trend: "+720"
    },
    {
      rank: 3,
      name: "Lisa Chen",
      avatar: "👩‍🔬",
      points: 10480,
      streak: 19,
      coursesCompleted: 6,
      hoursLearned: 78,
      badge: "🎖️",
      level: "Expert",
      trend: "+650"
    }
  ];

  const categories = [
    {
      name: "Programming",
      icon: "💻",
      leader: "Alex Chen",
      points: 3240,
      participants: 1250
    },
    {
      name: "Design",
      icon: "🎨",
      leader: "Maria Rodriguez",
      points: 2890,
      participants: 850
    },
    {
      name: "Data Science",
      icon: "📊",
      leader: "David Kim",
      points: 2650,
      participants: 620
    },
    {
      name: "Marketing",
      icon: "📱",
      leader: "Sarah Johnson",
      points: 2340,
      participants: 480
    }
  ];

  const achievements = [
    {
      title: "Learning Streak",
      description: "7 days of continuous learning",
      icon: "🔥",
      progress: 70,
      target: 10,
      current: 7
    },
    {
      title: "Course Master",
      description: "Complete 5 courses this month",
      icon: "🎓",
      progress: 60,
      target: 5,
      current: 3
    },
    {
      title: "Mentor Helper",
      description: "Help 10 students this week",
      icon: "🤝",
      progress: 40,
      target: 10,
      current: 4
    },
    {
      title: "Knowledge Sharer",
      description: "Create 3 blog posts",
      icon: "✍️",
      progress: 33,
      target: 3,
      current: 1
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
              <Link to="/leaderboard" className="text-primary font-medium">Leaderboard</Link>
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
              Learning Leaderboard
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Compete with learners worldwide and celebrate your achievements
            </p>
          </div>
        </div>
      </section>

      {/* Your Stats */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-card border-border/50 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-6 h-6 text-accent mr-2" />
                Your Stats
              </CardTitle>
              <CardDescription>Your current learning progress and ranking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl mb-2">🏅</div>
                  <div className="text-2xl font-bold text-primary">2,150</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="text-2xl font-bold text-learning-green">#23</div>
                  <div className="text-sm text-muted-foreground">Global Rank</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🔥</div>
                  <div className="text-2xl font-bold text-accent">7</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <div className="text-2xl font-bold text-learning-blue">12</div>
                  <div className="text-sm text-muted-foreground">Courses Done</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Leaderboard Tabs */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="weekly">This Week</TabsTrigger>
              <TabsTrigger value="monthly">This Month</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>
            
            <TabsContent value="weekly">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2 flex items-center">
                  <Zap className="w-6 h-6 text-accent mr-2" />
                  Weekly Champions
                </h2>
                <p className="text-muted-foreground">Top performers this week</p>
              </div>
              <div className="space-y-4">
                {weeklyLeaders.map((leader, index) => (
                  <LeaderCard key={leader.rank} leader={leader} showTrend={true} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="monthly">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2 flex items-center">
                  <Crown className="w-6 h-6 text-accent mr-2" />
                  Monthly Legends
                </h2>
                <p className="text-muted-foreground">Top performers this month</p>
              </div>
              <div className="space-y-4">
                {monthlyLeaders.map((leader, index) => (
                  <LeaderCard key={leader.rank} leader={leader} showTrend={true} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="categories">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2 flex items-center">
                  <Target className="w-6 h-6 text-accent mr-2" />
                  Category Leaders
                </h2>
                <p className="text-muted-foreground">Top performers by learning category</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((category, index) => (
                  <Card key={index} className="bg-gradient-card border-border/50">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="text-3xl mr-3">{category.icon}</div>
                          <div>
                            <CardTitle className="text-lg">{category.name}</CardTitle>
                            <CardDescription>{category.participants} participants</CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-gradient-primary text-primary-foreground">Leader</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{category.leader}</div>
                          <div className="text-sm text-muted-foreground">{category.points} points</div>
                        </div>
                        <Button size="sm" variant="outline">View Category</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2 flex items-center">
              <Award className="w-6 h-6 text-accent mr-2" />
              Your Achievements
            </h2>
            <p className="text-muted-foreground">Track your progress towards learning milestones</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="bg-gradient-card border-border/50">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="text-3xl mr-3">{achievement.icon}</div>
                      <div>
                        <CardTitle className="text-lg">{achievement.title}</CardTitle>
                        <CardDescription>{achievement.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>{achievement.current} / {achievement.target}</span>
                      <span className="text-primary font-medium">{achievement.progress}%</span>
                    </div>
                    <Progress value={achievement.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification Info */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How Points Work</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Earn points through various learning activities and unlock rewards
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-card border-border/50 text-center">
              <CardHeader>
                <div className="text-4xl mb-2">📚</div>
                <CardTitle className="text-lg">Complete Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary mb-2">100-500 XP</div>
                <p className="text-sm text-muted-foreground">Based on course difficulty and length</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card border-border/50 text-center">
              <CardHeader>
                <div className="text-4xl mb-2">🏆</div>
                <CardTitle className="text-lg">Pass Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent mb-2">50-200 XP</div>
                <p className="text-sm text-muted-foreground">Higher scores earn more points</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card border-border/50 text-center">
              <CardHeader>
                <div className="text-4xl mb-2">👥</div>
                <CardTitle className="text-lg">Mentor Others</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-learning-green mb-2">50 XP/hour</div>
                <p className="text-sm text-muted-foreground">Help others and earn rewards</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card border-border/50 text-center">
              <CardHeader>
                <div className="text-4xl mb-2">✍️</div>
                <CardTitle className="text-lg">Create Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-learning-blue mb-2">25-100 XP</div>
                <p className="text-sm text-muted-foreground">Share knowledge through blogs and posts</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

const LeaderCard = ({ leader, showTrend }: { leader: any, showTrend?: boolean }) => {
  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-gray-900";
      case 3:
        return "bg-gradient-to-r from-orange-400 to-orange-600 text-orange-900";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${getRankStyle(leader.rank)}`}>
              {leader.rank <= 3 ? leader.badge : `#${leader.rank}`}
            </div>
            <div className="text-4xl">{leader.avatar}</div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-lg">{leader.name}</h3>
                <Badge variant="outline">{leader.level}</Badge>
                {showTrend && (
                  <Badge className="bg-learning-green text-learning-green-foreground">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {leader.trend}
                  </Badge>
                )}
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-1" />
                  {leader.points} XP
                </div>
                <div className="flex items-center">
                  <Flame className="w-4 h-4 mr-1" />
                  {leader.streak} day streak
                </div>
              </div>
            </div>
          </div>
          <div className="text-right space-y-1">
            <div className="text-sm text-muted-foreground">This week</div>
            <div className="font-semibold">{leader.coursesCompleted} courses</div>
            <div className="text-sm text-muted-foreground">{leader.hoursLearned}h learned</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Leaderboard;