import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  ExternalLink, 
  ShoppingCart,
  Brain,
  MessageSquare,
  Star,
  Sparkles,
  TrendingUp,
  Package
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AuthModal } from "@/components/auth/AuthModal";
import { AIChat } from "@/components/chat/AIChat";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  product_url: string;
  image_url: string;
  category: string;
}

export default function UpdatedMarketplace() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { toast } = useToast();

  const categories = ["All", "Education", "Design", "Development", "Career"];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading products",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleProductClick = (productUrl: string) => {
    window.open(productUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/20 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="absolute -inset-1 bg-gradient-primary opacity-20 rounded-xl blur animate-pulse" />
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SkillShare
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</Link>
              <Link to="/mentors" className="text-muted-foreground hover:text-foreground transition-colors">Mentors</Link>
              <Link to="/marketplace" className="text-foreground font-medium">Marketplace</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => setChatOpen(true)}
                className="border-border/50 hover:bg-muted/50"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Ask AI
              </Button>
              <Button 
                variant="outline" 
                onClick={async () => { await supabase.auth.signOut(); window.location.assign('/login'); }}
                className="border-border/50 hover:bg-muted/50"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="absolute inset-0 bg-gradient-cyber animate-pulse" />
        
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-full border border-border/20">
                <Package className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">Premium Products</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Digital</span>
              <br />
              <span className="bg-gradient-accent bg-clip-text text-transparent">Marketplace</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Discover premium tools, resources, and services to accelerate your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products and services..."
                className="pl-10 bg-input/50 border-border/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category 
                    ? "bg-gradient-primary hover:shadow-neon" 
                    : "border-border/50 hover:bg-muted/50"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="bg-gradient-card border-border/50 animate-pulse">
                  <div className="aspect-video bg-muted/50 rounded-t-lg" />
                  <CardHeader>
                    <div className="h-4 bg-muted/50 rounded w-3/4" />
                    <div className="h-3 bg-muted/50 rounded w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 bg-muted/50 rounded" />
                      <div className="h-8 bg-muted/50 rounded" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <Card 
                  key={product.id} 
                  className="bg-gradient-card border-border/50 hover:shadow-cyber transition-all duration-500 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => handleProductClick(product.product_url)}
                >
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Button 
                      size="sm"
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-primary hover:shadow-neon rounded-full"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-gradient-accent text-accent-foreground">
                        {product.category}
                      </Badge>
                    </div>
                    
                    {index === 0 && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-gradient-secondary text-secondary-foreground">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-2">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <Star className="w-4 h-4 text-yellow-500" />
                        <Star className="w-4 h-4 text-yellow-500" />
                        <Star className="w-4 h-4 text-yellow-500" />
                        <Star className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground ml-1">4.0</span>
                      </div>
                      <span className="text-2xl font-bold text-primary">
                        ${product.price}
                      </span>
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-accent hover:shadow-hologram opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProductClick(product.product_url);
                      }}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      View Product
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filter criteria
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="bg-gradient-primary hover:shadow-neon"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              Featured Products
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hand-picked premium resources to supercharge your learning
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-gradient-card border-border/50 hover:shadow-depth transition-all duration-500 p-8 text-center">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold mb-4">Premium Learning Bundle</h3>
              <p className="text-muted-foreground mb-6">
                Access to all premium courses, 1-on-1 mentoring, and exclusive content
              </p>
              <div className="text-4xl font-bold text-primary mb-6">$299.99</div>
              <Button 
                className="bg-gradient-primary hover:shadow-neon text-lg px-8 py-3"
                onClick={() => handleProductClick('https://skillswap.com/premium-bundle')}
              >
                Get Bundle
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </Card>
            
            <Card className="bg-gradient-card border-border/50 hover:shadow-depth transition-all duration-500 p-8 text-center">
              <div className="text-6xl mb-4">💼</div>
              <h3 className="text-2xl font-bold mb-4">Career Accelerator</h3>
              <p className="text-muted-foreground mb-6">
                Personalized career coaching, resume review, and interview preparation
              </p>
              <div className="text-4xl font-bold text-primary mb-6">$149.99</div>
              <Button 
                className="bg-gradient-accent hover:shadow-hologram text-lg px-8 py-3"
                onClick={() => handleProductClick('https://skillswap.com/career-coaching')}
              >
                Start Coaching
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <AIChat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}