import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  Play, 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Award, 
  Target,
  CheckCircle2,
  Sparkles
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  instructor_name: string;
  instructor_bio: string;
  instructor_avatar: string;
  price: number;
  is_free: boolean;
  video_url: string;
  thumbnail_url: string;
  level: string;
  category: string;
  tags: string[];
  rating: number;
  student_count: number;
  duration_hours: number;
}

interface CourseModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CourseModal({ course, isOpen, onClose }: CourseModalProps) {
  if (!course) return null;

  const learningOutcomes = [
    "Master core concepts and practical applications",
    "Build real-world projects to strengthen your portfolio",
    "Gain hands-on experience with industry tools",
    "Develop problem-solving skills through challenges",
    "Connect with a community of like-minded learners"
  ];

  const prerequisites = course.level === "Beginner" ? [
    "Basic computer literacy",
    "Enthusiasm to learn",
    "Access to a computer"
  ] : course.level === "Intermediate" ? [
    "Foundational knowledge in the subject",
    "Previous project experience",
    "Familiarity with basic tools"
  ] : [
    "Advanced understanding of fundamentals",
    "Professional or academic experience",
    "Complex project portfolio"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-card border-border/50 backdrop-blur-xl">
        <DialogHeader className="space-y-4">
          <div className="relative">
            <img 
              src={course.thumbnail_url} 
              alt={course.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-lg" />
            <Button 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-primary hover:shadow-neon rounded-full w-16 h-16"
            >
              <Play className="w-8 h-8" />
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
                {course.level}
              </Badge>
              <Badge variant="outline" className="border-accent text-accent">
                {course.category}
              </Badge>
              {course.is_free && (
                <Badge className="bg-gradient-secondary text-secondary-foreground">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Free
                </Badge>
              )}
            </div>
            <DialogTitle className="text-3xl font-bold leading-tight">
              {course.title}
            </DialogTitle>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {course.description}
            </p>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Instructor */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Meet Your Instructor
              </h3>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 text-4xl">
                  <AvatarImage src={course.instructor_avatar} />
                  <AvatarFallback>{course.instructor_avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{course.instructor_name}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {course.instructor_bio}
                  </p>
                </div>
              </div>
            </div>

            <Separator className="border-border/50" />

            {/* Learning Outcomes */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                What You'll Learn
              </h3>
              <div className="grid gap-3">
                {learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="border-border/50" />

            {/* Prerequisites */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Prerequisites
              </h3>
              <div className="grid gap-3">
                {prerequisites.map((prereq, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0" />
                    <span className="text-muted-foreground">{prereq}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="border-border/50" />

            {/* Course Tags */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Skills You'll Gain</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="border-primary/30 text-primary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Stats */}
            <div className="bg-muted/20 rounded-lg p-6 space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {course.is_free ? "Free" : `$${course.price}`}
                </div>
                {!course.is_free && (
                  <div className="text-sm text-muted-foreground line-through">
                    ${(course.price * 1.5).toFixed(2)}
                  </div>
                )}
              </div>

              <Button className="w-full bg-gradient-primary hover:shadow-neon text-lg py-6">
                <Play className="w-5 h-5 mr-2" />
                {course.is_free ? "Start Learning" : "Enroll Now"}
              </Button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Duration
                  </span>
                  <span className="font-medium">{course.duration_hours} hours</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    Students
                  </span>
                  <span className="font-medium">{course.student_count.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Star className="w-4 h-4" />
                    Rating
                  </span>
                  <span className="font-medium">{course.rating} / 5.0</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-foregrouns">
                    <Award className="w-4 h-4" />
                    Certificate
                  </span>
                  <span className="font-medium">Included</span>
                </div>
              </div>
            </div>

            {/* Demo Video */}
            <div className="bg-muted/20 rounded-lg p-4 space-y-3">
              <h4 className="font-semibold">Demo Video</h4>
              <div className="relative aspect-video bg-muted/50 rounded-lg overflow-hidden">
                <video 
                  controls 
                  className="w-full h-full"
                  poster={course.thumbnail_url}
                >
                  <source src={course.video_url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-xs text-muted-foreground">
                Preview the course content and teaching style
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}