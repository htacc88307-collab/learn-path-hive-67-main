import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Index from "./pages/Index";
import UpdatedCourses from "./pages/UpdatedCourses";
import CreateCourse from "./pages/CreateCourse";
import Mentors from "./pages/Mentors";
import Leaderboard from "./pages/Leaderboard";
import UpdatedMarketplace from "./pages/UpdatedMarketplace";
import Products from "./pages/Products";
import SkillSwap from "./pages/SkillSwap";
import Community from "./pages/Community";
import Microlearning from "./pages/Microlearning";
import Blog from "./pages/Blog";
import LiveClasses from "./pages/LiveClasses";
import Certifications from "./pages/Certifications";
import Roadmaps from "./pages/Roadmaps";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setIsAuthenticated(!!session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  if (isAuthenticated === null) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
        Loading...
      </div>
    </div>;
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* Show login at root first */}
          <Route path="/" element={<Login />} />
          {/* Authenticated pages */}
          <Route path="/home" element={<AuthGuard><Home /></AuthGuard>} />
          <Route path="/dashboard" element={<AuthGuard><Index /></AuthGuard>} />
          <Route path="/courses" element={<AuthGuard><UpdatedCourses /></AuthGuard>} />
          <Route path="/create-course" element={<AuthGuard><CreateCourse /></AuthGuard>} />
          <Route path="/mentors" element={<AuthGuard><Mentors /></AuthGuard>} />
          <Route path="/leaderboard" element={<AuthGuard><Leaderboard /></AuthGuard>} />
          <Route path="/marketplace" element={<AuthGuard><UpdatedMarketplace /></AuthGuard>} />
          <Route path="/products" element={<AuthGuard><Products /></AuthGuard>} />
          <Route path="/skill-swap" element={<AuthGuard><SkillSwap /></AuthGuard>} />
          <Route path="/community" element={<AuthGuard><Community /></AuthGuard>} />
          <Route path="/microlearning" element={<AuthGuard><Microlearning /></AuthGuard>} />
          <Route path="/blog" element={<AuthGuard><Blog /></AuthGuard>} />
          <Route path="/live-classes" element={<AuthGuard><LiveClasses /></AuthGuard>} />
          <Route path="/certifications" element={<AuthGuard><Certifications /></AuthGuard>} />
          <Route path="/roadmaps" element={<AuthGuard><Roadmaps /></AuthGuard>} />
          <Route path="/profile" element={<AuthGuard><Profile /></AuthGuard>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
