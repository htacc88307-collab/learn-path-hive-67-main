import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Star, 
  ShoppingBag, 
  Download,
  Brain,
  Book,
  Headphones,
  Video,
  FileText,
  Package,
  Heart,
  DollarSign,
  Users,
  Eye
} from "lucide-react";
import { Link } from "react-router-dom";

const Marketplace = () => {
  const categories = [
    { icon: Book, name: "eBooks", count: 250, color: "text-learning-blue" },
    { icon: Video, name: "Video Courses", count: 180, color: "text-learning-purple" },
    { icon: Headphones, name: "Audio Books", count: 120, color: "text-learning-pink" },
    { icon: FileText, name: "Templates", count: 90, color: "text-learning-green" },
    { icon: Package, name: "Physical Products", count: 45, color: "text-accent" },
    { icon: Brain, name: "AI Tools", count: 30, color: "text-learning-orange" }
  ];

  const products = [
    {
      id: 1,
      title: "Complete React Developer Handbook",
      seller: "Sarah Chen",
      category: "eBooks",
      type: "Digital",
      price: 29.99,
      originalPrice: 49.99,
      rating: 4.8,
      sales: 1250,
      views: 8500,
      image: "📚",
      description: "Comprehensive guide to modern React development with practical examples.",
      tags: ["React", "JavaScript", "Frontend"],
      featured: true,
      bestseller: true
    },
    {
      id: 2,
      title: "UX Design System Kit",
      seller: "Emma Rodriguez",
      category: "Templates",
      type: "Digital",
      price: 39.99,
      originalPrice: 59.99,
      rating: 4.9,
      sales: 890,
      views: 5200,
      image: "🎨",
      description: "Professional design system with components, colors, and typography.",
      tags: ["Design", "Figma", "UI/UX"],
      featured: true,
      bestseller: false
    },
    {
      id: 3,
      title: "AI Prompt Engineering Masterclass",
      seller: "Dr. Alex Kumar",
      category: "Video Courses",
      type: "Digital",
      price: 79.99,
      originalPrice: 119.99,
      rating: 4.7,
      sales: 650,
      views: 3800,
      image: "🤖",
      description: "Learn to craft effective prompts for ChatGPT, Claude, and other AI models.",
      tags: ["AI", "Prompts", "ChatGPT"],
      featured: false,
      bestseller: true
    },
    {
      id: 4,
      title: "Data Science Cheat Sheets Bundle",
      seller: "Michael Zhang",
      category: "Templates",
      type: "Digital",
      price: 19.99,
      originalPrice: 29.99,
      rating: 4.6,
      sales: 2100,
      views: 12000,
      image: "📊",
      description: "Essential formulas, functions, and concepts for data science.",
      tags: ["Data Science", "Python", "Statistics"],
      featured: false,
      bestseller: true
    },
    {
      id: 5,
      title: "Marketing Automation Toolkit",
      seller: "Lisa Park",
      category: "AI Tools",
      type: "Digital",
      price: 49.99,
      originalPrice: 79.99,
      rating: 4.5,
      sales: 420,
      views: 2900,
      image: "📈",
      description: "Automated workflows and templates for email marketing campaigns.",
      tags: ["Marketing", "Automation", "Email"],
      featured: false,
      bestseller: false
    },
    {
      id: 6,
      title: "Photography Presets Collection",
      seller: "James Wilson",
      category: "Templates",
      type: "Digital",
      price: 24.99,
      originalPrice: 39.99,
      rating: 4.7,
      sales: 780,
      views: 4600,
      image: "📸",
      description: "Professional Lightroom presets for portrait and landscape photography.",
      tags: ["Photography", "Lightroom", "Presets"],
      featured: false,
      bestseller: false
    }
  ];

  const featuredProducts = products.filter(product => product.featured);
  const bestsellerProducts = products.filter(product => product.bestseller);
  const allProducts = products;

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
              <Link to="/marketplace" className="text-primary font-medium">Marketplace</Link>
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
              Learning Marketplace
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover premium learning resources created by our community of experts
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search products, books, templates..." 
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
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="0-25">$0 - $25</SelectItem>
                  <SelectItem value="25-50">$25 - $50</SelectItem>
                  <SelectItem value="50-100">$50 - $100</SelectItem>
                  <SelectItem value="100+">$100+</SelectItem>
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-4 text-center">
                  <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-2`} />
                  <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} items</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="featured" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="bestsellers">Bestsellers</TabsTrigger>
              <TabsTrigger value="all">All Products</TabsTrigger>
            </TabsList>
            
            <TabsContent value="featured">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Featured Products</h2>
                <p className="text-muted-foreground">Curated selection of top-quality learning resources</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="bestsellers">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Bestsellers</h2>
                <p className="text-muted-foreground">Most popular products in our marketplace</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bestsellerProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="all">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">All Products</h2>
                  <p className="text-muted-foreground">{allProducts.length} products available</p>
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
                {allProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Seller Dashboard CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Become a Seller</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Share your expertise and earn money by selling your digital products, courses, and resources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Start Selling
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductCard = ({ product }: { product: any }) => {
  return (
    <Card className="bg-gradient-card border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-4xl">{product.image}</div>
          <div className="flex flex-col gap-1">
            {product.featured && (
              <Badge className="bg-gradient-primary text-primary-foreground text-xs">Featured</Badge>
            )}
            {product.bestseller && (
              <Badge className="bg-gradient-accent text-accent-foreground text-xs">Bestseller</Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{product.category}</Badge>
          <Badge variant="outline">{product.type}</Badge>
        </div>
        <CardTitle className="text-lg line-clamp-2">{product.title}</CardTitle>
        <CardDescription className="text-sm">by {product.seller}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {product.tags.slice(0, 3).map((tag: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-2 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center">
            <Star className="w-3 h-3 text-yellow-500 mr-1" />
            {product.rating}
          </div>
          <div className="flex items-center">
            <ShoppingBag className="w-3 h-3 mr-1" />
            {product.sales}
          </div>
          <div className="flex items-center">
            <Eye className="w-3 h-3 mr-1" />
            {product.views}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through ml-2">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="sm" className="bg-gradient-primary">
              <Download className="w-4 h-4 mr-1" />
              Buy
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Marketplace;