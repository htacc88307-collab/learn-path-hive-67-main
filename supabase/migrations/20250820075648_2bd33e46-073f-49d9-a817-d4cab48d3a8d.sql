-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Profiles are viewable by everyone" 
ON public.profiles 
FOR SELECT 
USING (true);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger for timestamps
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create courses table with video support
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  instructor_name TEXT NOT NULL,
  instructor_bio TEXT,
  instructor_avatar TEXT,
  price DECIMAL(10,2) DEFAULT 0,
  is_free BOOLEAN DEFAULT true,
  video_url TEXT,
  thumbnail_url TEXT,
  level TEXT CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')) DEFAULT 'Beginner',
  category TEXT,
  tags TEXT[],
  rating DECIMAL(2,1) DEFAULT 0,
  student_count INTEGER DEFAULT 0,
  duration_hours INTEGER DEFAULT 0,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for courses
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Create policies for courses
CREATE POLICY "Courses are viewable by everyone" 
ON public.courses 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create courses" 
ON public.courses 
FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own courses" 
ON public.courses 
FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own courses" 
ON public.courses 
FOR DELETE 
USING (auth.uid() = created_by);

-- Add trigger for courses timestamps
CREATE TRIGGER update_courses_updated_at
BEFORE UPDATE ON public.courses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some demo courses with videos
INSERT INTO public.courses (title, description, instructor_name, instructor_bio, instructor_avatar, price, is_free, video_url, thumbnail_url, level, category, tags, rating, student_count, duration_hours) VALUES 
('React Fundamentals', 'Master the basics of React with hands-on projects and real-world examples. Learn components, hooks, state management, and modern React patterns.', 'Sarah Chen', 'Full-stack developer with 8+ years experience building scalable web applications', '👩‍💻', 0, true, 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400', 'Beginner', 'Web Development', ARRAY['React', 'JavaScript', 'Frontend'], 4.8, 1250, 12),

('Python for Data Science', 'Complete guide to Python programming for data analysis, visualization, and machine learning. Includes NumPy, Pandas, Matplotlib, and Scikit-learn.', 'Dr. Alex Kumar', 'Data scientist and AI researcher with PhD in Computer Science. Published 50+ research papers.', '👨‍🔬', 0, true, 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4', 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400', 'Intermediate', 'Data Science', ARRAY['Python', 'Data Analysis', 'Machine Learning'], 4.9, 2100, 18),

('UI/UX Design Mastery', 'Learn modern design principles, user research, prototyping, and design systems. Create beautiful and functional user interfaces.', 'Emma Rodriguez', 'Senior UX Designer at top tech companies. Led design for apps with 10M+ users.', '👩‍🎨', 0, true, 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400', 'Beginner', 'Design', ARRAY['UI Design', 'UX Research', 'Figma'], 4.7, 1800, 15),

('Advanced JavaScript', 'Deep dive into JavaScript fundamentals, async programming, design patterns, and performance optimization for modern web applications.', 'Michael Zhang', 'Senior Software Engineer with expertise in JavaScript ecosystems and performance optimization.', '👨‍💻', 0, true, 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4', 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400', 'Advanced', 'Web Development', ARRAY['JavaScript', 'ES6+', 'Performance'], 4.6, 950, 20),

('Digital Marketing Fundamentals', 'Complete guide to digital marketing including SEO, social media, content marketing, and analytics. Build your online presence.', 'Lisa Thompson', 'Digital marketing expert with 10+ years helping businesses grow online. Certified Google Ads specialist.', '👩‍💼', 0, true, 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', 'Beginner', 'Marketing', ARRAY['SEO', 'Social Media', 'Analytics'], 4.5, 1600, 14);

-- Create products table for marketplace
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  product_url TEXT NOT NULL,
  image_url TEXT,
  category TEXT,
  seller_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Create policies for products
CREATE POLICY "Products are viewable by everyone" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create products" 
ON public.products 
FOR INSERT 
WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Users can update their own products" 
ON public.products 
FOR UPDATE 
USING (auth.uid() = seller_id);

-- Add trigger for products timestamps
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert demo products
INSERT INTO public.products (name, description, price, product_url, image_url, category) VALUES 
('Premium Course Bundle', 'Access to all premium courses with lifetime updates and 1-on-1 mentoring sessions', 299.99, 'https://skillshare.com/premium-bundle', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400', 'Education'),
('Design System Template', 'Complete design system with 100+ components, icons, and documentation', 79.99, 'https://skillshare.com/design-system', 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400', 'Design'),
('Code Review Service', 'Professional code review by senior developers with detailed feedback and improvements', 149.99, 'https://skillshare.com/code-review', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400', 'Development'),
('Career Coaching Session', '1-hour personalized career coaching session with industry experts', 99.99, 'https://skillshare.com/career-coaching', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 'Career');