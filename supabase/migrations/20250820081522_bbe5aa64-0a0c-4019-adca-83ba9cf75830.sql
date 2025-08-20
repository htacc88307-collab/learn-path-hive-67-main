
-- Create tokens table for user rewards
CREATE TABLE public.tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  amount INTEGER NOT NULL DEFAULT 0,
  earned_from TEXT, -- 'course_completion', 'skill_swap', etc.
  course_id UUID REFERENCES public.courses(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create microlearning modules table
CREATE TABLE public.microlearning_modules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES public.courses(id) NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  order_index INTEGER NOT NULL,
  duration_minutes INTEGER DEFAULT 5,
  video_url TEXT,
  is_completed BOOLEAN DEFAULT false,
  user_id UUID REFERENCES auth.users,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create skill swapping table
CREATE TABLE public.skill_swaps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  requester_id UUID REFERENCES auth.users NOT NULL,
  provider_id UUID REFERENCES auth.users,
  skill_offered TEXT NOT NULL,
  skill_wanted TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'open', -- 'open', 'matched', 'completed'
  tokens_reward INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create anonymous social posts table
CREATE TABLE public.social_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  content TEXT NOT NULL,
  anonymous_name TEXT NOT NULL, -- Generated anonymous name
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create comments table for social posts
CREATE TABLE public.social_comments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES public.social_posts(id) NOT NULL,
  user_id UUID REFERENCES auth.users NOT NULL,
  content TEXT NOT NULL,
  anonymous_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create course enrollments table
CREATE TABLE public.course_enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  course_id UUID REFERENCES public.courses(id) NOT NULL,
  progress INTEGER DEFAULT 0, -- percentage
  is_completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  tokens_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- Enable RLS on all new tables
ALTER TABLE public.tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.microlearning_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_swaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;

-- RLS policies for tokens
CREATE POLICY "Users can view their own tokens" ON public.tokens FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "System can insert tokens" ON public.tokens FOR INSERT WITH CHECK (true);

-- RLS policies for microlearning modules
CREATE POLICY "Users can view all modules" ON public.microlearning_modules FOR SELECT USING (true);
CREATE POLICY "Users can update their own progress" ON public.microlearning_modules FOR UPDATE USING (auth.uid() = user_id);

-- RLS policies for skill swaps
CREATE POLICY "Users can view all skill swaps" ON public.skill_swaps FOR SELECT USING (true);
CREATE POLICY "Users can create skill swaps" ON public.skill_swaps FOR INSERT WITH CHECK (auth.uid() = requester_id);
CREATE POLICY "Users can update their own skill swaps" ON public.skill_swaps FOR UPDATE USING (auth.uid() = requester_id OR auth.uid() = provider_id);

-- RLS policies for social posts
CREATE POLICY "Users can view all posts" ON public.social_posts FOR SELECT USING (true);
CREATE POLICY "Users can create posts" ON public.social_posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own posts" ON public.social_posts FOR UPDATE USING (auth.uid() = user_id);

-- RLS policies for social comments
CREATE POLICY "Users can view all comments" ON public.social_comments FOR SELECT USING (true);
CREATE POLICY "Users can create comments" ON public.social_comments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS policies for course enrollments
CREATE POLICY "Users can view their own enrollments" ON public.course_enrollments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create enrollments" ON public.course_enrollments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own enrollments" ON public.course_enrollments FOR UPDATE USING (auth.uid() = user_id);

-- Add new courses with Indian themes and rupee pricing
INSERT INTO public.courses (title, description, instructor_name, instructor_bio, instructor_avatar, price, is_free, video_url, thumbnail_url, level, category, tags, rating, student_count, duration_hours) VALUES
('Complete React Development in Hindi', 'Master React.js with practical projects. Learn components, hooks, state management, and build real applications step by step.', 'Priya Sharma', 'Senior Frontend Developer at Google India with 8+ years experience in React development', '👩‍💻', 2999, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800', 'Beginner', 'Web Development', ['React', 'JavaScript', 'Frontend', 'Hindi'], 4.8, 12500, 40),

('Digital Marketing Mastery', 'Complete digital marketing course covering SEO, social media, Google Ads, content marketing and analytics for Indian market.', 'Rajesh Kumar', 'Digital Marketing Expert helping 500+ Indian businesses grow online', '👨‍💼', 1999, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', 'Intermediate', 'Marketing', ['SEO', 'Social Media', 'Google Ads', 'Analytics'], 4.7, 8900, 25),

('Python for Data Science', 'Learn Python programming specifically for data analysis, machine learning, and AI applications with real Indian datasets.', 'Dr. Anita Singh', 'Data Scientist at IIT Delhi, PhD in Computer Science, 10+ years in ML research', '👩‍🔬', 3499, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=800', 'Advanced', 'Data Science', ['Python', 'Machine Learning', 'Data Analysis', 'AI'], 4.9, 15600, 50),

('Mobile App Development with Flutter', 'Build beautiful cross-platform mobile apps using Flutter and Dart. Perfect for Indian startup ecosystem.', 'Arjun Patel', 'Mobile App Developer, built 20+ apps with 10M+ downloads', '👨‍💻', 2499, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', 'Intermediate', 'Mobile Development', ['Flutter', 'Dart', 'Mobile Apps', 'Cross Platform'], 4.6, 7800, 35),

('Graphic Design Fundamentals', 'Master Adobe Photoshop, Illustrator, and design principles. Create stunning visuals for Indian brands and businesses.', 'Meera Joshi', 'Creative Director at leading Indian advertising agency, 12+ years experience', '👩‍🎨', 1799, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', 'Beginner', 'Design', ['Photoshop', 'Illustrator', 'Design Theory', 'Branding'], 4.5, 9200, 30),

('Full Stack Web Development', 'Complete MERN stack course - MongoDB, Express, React, Node.js. Build and deploy full stack applications.', 'Vikram Gupta', 'Full Stack Developer at Flipkart, mentor to 1000+ developers', '👨‍💻', 4999, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800', 'Advanced', 'Web Development', ['MERN Stack', 'MongoDB', 'Express', 'Node.js'], 4.8, 11300, 60),

('Content Writing & Blogging', 'Learn professional content writing, SEO writing, blogging strategies for Indian audience and global markets.', 'Sneha Reddy', 'Content Marketing Manager at leading SaaS company, published author', '👩‍✍️', 1299, false, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800', 'Beginner', 'Content Marketing', ['Content Writing', 'SEO', 'Blogging', 'Copywriting'], 4.4, 6500, 20),

('Freelancing Success Blueprint', 'Complete guide to freelancing in India - finding clients, pricing, project management, and scaling your business.', 'Amit Agarwal', 'Successful freelancer earning 50L+ annually, helped 2000+ freelancers', '👨‍💼', 999, true, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800', 'Beginner', 'Business', ['Freelancing', 'Business', 'Client Management', 'Pricing'], 4.7, 13400, 15);

-- Update existing courses to use rupee pricing
UPDATE public.courses SET price = price * 83 WHERE price > 0; -- Convert USD to INR approximately
