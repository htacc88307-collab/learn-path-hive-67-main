import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Video, 
  FileText, 
  Image, 
  Brain, 
  Code, 
  Palette, 
  TrendingUp, 
  Camera, 
  Music, 
  Briefcase, 
  BookOpen,
  Plus,
  X,
  Save,
  Eye,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const CreateCourse = () => {
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    category: "",
    level: "",
    price: "",
    duration: "",
    prerequisites: [] as string[],
    skills: [] as string[],
    isPaid: false
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [newPrerequisite, setNewPrerequisite] = useState("");
  const [newSkill, setNewSkill] = useState("");

  const categories = [
    { icon: Code, name: "Programming", color: "text-learning-blue" },
    { icon: Brain, name: "AI & Machine Learning", color: "text-learning-purple" },
    { icon: Palette, name: "Design", color: "text-learning-pink" },
    { icon: TrendingUp, name: "Business", color: "text-learning-green" },
    { icon: Camera, name: "Photography", color: "text-accent" },
    { icon: Music, name: "Music", color: "text-learning-orange" },
    { icon: Briefcase, name: "Career", color: "text-learning-blue" },
    { icon: BookOpen, name: "Academic", color: "text-learning-purple" }
  ];

  const addPrerequisite = () => {
    if (newPrerequisite.trim()) {
      setCourseForm(prev => ({
        ...prev,
        prerequisites: [...prev.prerequisites, newPrerequisite.trim()]
      }));
      setNewPrerequisite("");
    }
  };

  const removePrerequisite = (index: number) => {
    setCourseForm(prev => ({
      ...prev,
      prerequisites: prev.prerequisites.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setCourseForm(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    setCourseForm(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleInputChange = (field: string, value: any) => {
    setCourseForm(prev => ({ ...prev, [field]: value }));
  };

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
            <div className="flex items-center space-x-4">
              <Link to="/courses">
                <Button variant="outline">Back to Courses</Button>
              </Link>
              <Button className="bg-gradient-primary hover:shadow-glow">
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-8 bg-gradient-hero/10">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Create Your Course
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Share your knowledge and expertise with learners worldwide
            </p>
          </div>
          
          {/* Progress */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Step {currentStep} of 4</span>
              <span className="text-sm text-muted-foreground">{Math.round((currentStep/4) * 100)}% Complete</span>
            </div>
            <Progress value={(currentStep/4) * 100} className="h-2" />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Basic Info</span>
              <span>Content</span>
              <span>Pricing</span>
              <span>Publish</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Tabs value={currentStep.toString()} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="1" onClick={() => setCurrentStep(1)}>Basic Info</TabsTrigger>
              <TabsTrigger value="2" onClick={() => setCurrentStep(2)}>Content</TabsTrigger>
              <TabsTrigger value="3" onClick={() => setCurrentStep(3)}>Pricing</TabsTrigger>
              <TabsTrigger value="4" onClick={() => setCurrentStep(4)}>Publish</TabsTrigger>
            </TabsList>

            {/* Step 1: Basic Information */}
            <TabsContent value="1">
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Course Details
                  </CardTitle>
                  <CardDescription>
                    Provide basic information about your course
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">Course Title *</Label>
                      <Input
                        id="title"
                        placeholder="e.g. Complete React Developer Course"
                        value={courseForm.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="bg-card border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration *</Label>
                      <Input
                        id="duration"
                        placeholder="e.g. 12 hours"
                        value={courseForm.duration}
                        onChange={(e) => handleInputChange('duration', e.target.value)}
                        className="bg-card border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Course Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what students will learn in this course..."
                      value={courseForm.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="bg-card border-border min-h-[120px]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Category *</Label>
                      <Select value={courseForm.category} onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger className="bg-card border-border">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.name} value={category.name}>
                              <div className="flex items-center gap-2">
                                <category.icon className={`w-4 h-4 ${category.color}`} />
                                {category.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Difficulty Level *</Label>
                      <Select value={courseForm.level} onValueChange={(value) => handleInputChange('level', value)}>
                        <SelectTrigger className="bg-card border-border">
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Prerequisites */}
                  <div className="space-y-3">
                    <Label>Prerequisites</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a prerequisite..."
                        value={newPrerequisite}
                        onChange={(e) => setNewPrerequisite(e.target.value)}
                        className="bg-card border-border"
                        onKeyPress={(e) => e.key === 'Enter' && addPrerequisite()}
                      />
                      <Button onClick={addPrerequisite} size="icon" variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {courseForm.prerequisites.map((prereq, index) => (
                        <Badge key={index} variant="secondary" className="bg-gradient-primary/10">
                          {prereq}
                          <button onClick={() => removePrerequisite(index)} className="ml-2">
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="space-y-3">
                    <Label>Skills Students Will Learn</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a skill..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        className="bg-card border-border"
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                      />
                      <Button onClick={addSkill} size="icon" variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {courseForm.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="bg-gradient-primary/10">
                          {skill}
                          <button onClick={() => removeSkill(index)} className="ml-2">
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => setCurrentStep(2)} className="bg-gradient-primary">
                      Next: Add Content
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Step 2: Content */}
            <TabsContent value="2">
              <div className="space-y-6">
                <Card className="bg-gradient-card border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Video className="w-5 h-5" />
                      Course Content
                    </CardTitle>
                    <CardDescription>
                      Upload your course materials and organize lessons
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Course Thumbnail */}
                    <div className="space-y-3">
                      <Label>Course Thumbnail</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                        <Image className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload course thumbnail (1280x720 recommended)
                        </p>
                        <Button variant="outline">
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Image
                        </Button>
                      </div>
                    </div>

                    {/* Video Upload */}
                    <div className="space-y-3">
                      <Label>Course Intro Video</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                        <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload an introduction video (2-5 minutes recommended)
                        </p>
                        <Button variant="outline">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Video
                        </Button>
                      </div>
                    </div>

                    {/* Lesson Planning */}
                    <div className="space-y-3">
                      <Label>Course Curriculum</Label>
                      <div className="bg-card/50 border border-border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium">Lessons & Modules</h4>
                          <Button variant="outline" size="sm">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Module
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Add modules and lessons to structure your course content
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setCurrentStep(1)}>
                        Previous
                      </Button>
                      <Button onClick={() => setCurrentStep(3)} className="bg-gradient-primary">
                        Next: Set Pricing
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Step 3: Pricing */}
            <TabsContent value="3">
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Course Pricing
                  </CardTitle>
                  <CardDescription>
                    Set your course pricing and monetization options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={courseForm.isPaid}
                      onCheckedChange={(checked) => handleInputChange('isPaid', checked)}
                    />
                    <Label>This is a paid course</Label>
                  </div>

                  {courseForm.isPaid && (
                    <div className="space-y-4 p-4 bg-card/50 rounded-lg border border-border">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Course Price ($)</Label>
                          <Input
                            id="price"
                            type="number"
                            placeholder="99"
                            value={courseForm.price}
                            onChange={(e) => handleInputChange('price', e.target.value)}
                            className="bg-card border-border"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Revenue Share</Label>
                          <div className="text-sm text-muted-foreground">
                            Platform: 20% • Instructor: 80%
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Pricing Strategy</Label>
                        <p className="text-sm text-muted-foreground">
                          • Consider your target audience and course value
                          • Research competitor pricing in your category
                          • You can offer promotions and discounts later
                        </p>
                      </div>
                    </div>
                  )}

                  {!courseForm.isPaid && (
                    <div className="p-4 bg-gradient-primary/10 rounded-lg border border-primary/20">
                      <h4 className="font-medium text-primary mb-2">Free Course Benefits</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Reach more students and build your reputation</li>
                        <li>• Collect student reviews and feedback</li>
                        <li>• Perfect for building your instructor profile</li>
                      </ul>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setCurrentStep(2)}>
                      Previous
                    </Button>
                    <Button onClick={() => setCurrentStep(4)} className="bg-gradient-primary">
                      Next: Review & Publish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Step 4: Publish */}
            <TabsContent value="4">
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Review & Publish
                  </CardTitle>
                  <CardDescription>
                    Review your course details before publishing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Course Preview */}
                  <div className="bg-card/50 border border-border rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Course Preview</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium">{courseForm.title || "Course Title"}</h4>
                        <p className="text-sm text-muted-foreground">
                          {courseForm.description || "Course description will appear here"}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {courseForm.category && (
                          <Badge variant="outline">{courseForm.category}</Badge>
                        )}
                        {courseForm.level && (
                          <Badge variant="secondary">{courseForm.level}</Badge>
                        )}
                      </div>
                      {courseForm.isPaid && courseForm.price && (
                        <div className="text-xl font-bold text-primary">
                          ${courseForm.price}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Publishing Options */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <Label>Publish immediately after review</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <Label>Allow course ratings and reviews</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch />
                      <Label>Send me notifications about student enrollments</Label>
                    </div>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <h4 className="font-medium text-blue-400 mb-2">Review Process</h4>
                    <p className="text-sm text-muted-foreground">
                      Your course will be reviewed by our team within 24-48 hours. 
                      You'll receive an email notification once it's approved and live.
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setCurrentStep(3)}>
                      Previous
                    </Button>
                    <div className="space-x-2">
                      <Button variant="outline">Save as Draft</Button>
                      <Button className="bg-gradient-primary hover:shadow-glow">
                        Submit for Review
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default CreateCourse;