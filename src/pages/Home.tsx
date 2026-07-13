import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from '../router';
import { coursesData } from '../data/courses';
import { 
  ArrowRight, 
  Play, 
  X,
  Code, 
  Lock, 
  LineChart, 
  BrainCircuit, 
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Briefcase,
  GraduationCap,
  Users,
  Clock,
  CheckCircle2,
  BookOpen,
  Laptop,
  Cpu,
  Wifi,
  Tv,
  Sprout,
  Layers,
  Code2,
  ShieldCheck,
  Palette
} from 'lucide-react';

// Import high-quality generated assets
// @ts-ignore
import heroStudentImg from '../assets/images/hero_student_1783619555973.jpg';
// @ts-ignore
import softwareCourseImg from '../assets/images/software_dev_course_1783619578373.jpg';
// @ts-ignore
import cybersecurityCourseImg from '../assets/images/cybersecurity_course_1783619590151.jpg';
// @ts-ignore
import dataAnalyticsCourseImg from '../assets/images/data_analytics_course_1783619600593.jpg';
// @ts-ignore
import aiCourseImg from '../assets/images/ai_course_1783619614069.jpg';

// Animated Counter Helper
interface AnimatedCounterProps {
  target: number;
  duration?: number;
}

function AnimatedCounter({ target, duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = progress * (2 - progress); // easeOutQuad
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    
    const animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <span>{count.toLocaleString()}</span>;
}

// Video Testimonial definitions
interface VideoTestimonial {
  id: string;
  name: string;
  track: string;
  title: string;
  duration: string;
  bgGradient: string;
  subtitles: string[];
  youtubeId: string;
}

const videoTestimonials: VideoTestimonial[] = [
  {
    id: "faith",
    name: "Faith Wambui",
    track: "Web Development",
    title: "Transitioning from hospitality to Full-Stack Developer",
    duration: "0:18",
    bgGradient: "from-emerald-500 to-teal-800",
    subtitles: [
      "I used to work long hours in hospitality with very little growth...",
      "But after joining Dazu Hub's software track, the hands-on labs changed everything.",
      "Within 3 months, I built standard web apps and landed my first developer role!",
      "The practical mentorship in Thika was exactly what I needed to launch my career."
    ],
    youtubeId: "EUY5XaeDsCI"
  },
  {
    id: "kevin",
    name: "Kevin Mwangi",
    track: "Cybersecurity & Networks",
    title: "Securing my first remote Security Operations Center role",
    duration: "0:18",
    bgGradient: "from-blue-600 to-indigo-900",
    subtitles: [
      "Getting into Cybersecurity was intimidating because of all the dry theory...",
      "At Dazu Hub, we practiced real ethical hacking and network security on live servers.",
      "That direct, hands-on physical experience was what set my resume apart.",
      "Now I work remotely for an international SOC team from right here in Thika!"
    ],
    youtubeId: "wsnMje68J9M"
  },
  {
    id: "naomi",
    name: "Naomi Chege",
    track: "Data Analytics",
    title: "From zero coding experience to corporate Data Analyst",
    duration: "0:18",
    bgGradient: "from-purple-600 to-fuchsia-950",
    subtitles: [
      "I had absolutely zero coding experience, not even basic HTML or scripting...",
      "The Data Analytics mentors took me step-by-step from Excel to complex SQL queries.",
      "We built interactive business dashboards for real Kenyan retail brands.",
      "I compiled my final project portfolio and got hired as a full-time Analyst!"
    ],
    youtubeId: "y0vgFgUXYAI"
  },
  {
    id: "david",
    name: "David Ochieng",
    track: "Ai & Digital Marketing",
    title: "Skyrocketing agency results with custom AI automated pipelines",
    duration: "0:18",
    bgGradient: "from-amber-500 to-orange-800",
    subtitles: [
      "We had a traditional marketing agency but struggled to scale client campaigns...",
      "The AI & Digital Marketing course taught us how to construct automated AI content loops.",
      "We learned to integrate LLM APIs and create smart campaigns that deliver massive ROI.",
      "We tripled our campaign conversion rates and halved our research time. Highly recommend!"
    ],
    youtubeId: "BK0wlEJ3nR4"
  }
];

function VideoPlayerModal({ video, onClose }: { video: VideoTestimonial; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-sm sm:max-w-md overflow-hidden relative flex flex-col aspect-[9/16] shadow-2xl animate-scale-up">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950 text-white shrink-0">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#15A24A] font-extrabold">{video.track}</span>
            <h3 className="font-extrabold text-xs sm:text-sm text-slate-100">{video.name} — Alumni Story</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Body */}
        <div className="relative flex-1 bg-black">
          <iframe 
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&modestbranding=1&rel=0`}
            title={`${video.name} Video Testimonial`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </div>
  );
}

// Slide definitions for the hero slider
interface HeroSlide {
  id: number;
  badge: string;
  title1: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  cta1Text: string;
  cta1Path: string;
  cta2Text: string;
  cta2Path?: string;
  showPlayBtn: boolean;
  imagePosition?: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    badge: "ONLINE E-LEARNING COURSE",
    titleAccent: "Online Education",
    title1: "Feels Like Real Classroom",
    description: "Practical, hands-on physical labs in Thika Town paired with direct industry mentorship to fast-track your tech career.",
    image: heroStudentImg,
    imageAlt: "Dazu Hub Tech Skills Student Profile",
    cta1Text: "Explore Courses",
    cta1Path: "/courses",
    cta2Text: "Watch Overview",
    showPlayBtn: true,
    imagePosition: "center top"
  },
  {
    id: 2,
    badge: "FUTURE-PROOF YOUR CAREER",
    titleAccent: "Master AI & Analytics",
    title1: "Lead The Industry Growth",
    description: "Empower your business or professional career with advanced Python, Data Analytics and automated generative AI content pipelines.",
    image: "https://i.pinimg.com/736x/4f/d6/5e/4fd65e9c73665937a0f7c5990de5ae35.jpg",
    imageAlt: "AI & Data Analytics Course",
    cta1Text: "Apply Online Now",
    cta1Path: "/apply",
    cta2Text: "Explore Courses",
    cta2Path: "/courses",
    showPlayBtn: false,
    imagePosition: "center"
  }
];

export default function Home() {
  const { navigate } = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Auto play slides
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(slideTimer);
  }, []);

  const testimonials = [
    {
      name: "Brian Mwangi",
      role: "Junior Full Stack Developer",
      company: "Saftech Solutions",
      image: "BM",
      quote: "Studying Software Development at Dazu Hub was the best decision of my career. The lab sessions are entirely hands-on. I had three production-ready web apps in my GitHub portfolio before graduating."
    },
    {
      name: "Mercy Chepkoech",
      role: "Data Analyst",
      company: "FinTech Africa",
      image: "MC",
      quote: "The Python and Tableau modules are world-class. Our trainers gave us real enterprise datasets to analyze. I was able to transition from an administrative role to technical Data Analytics smoothly!"
    },
    {
      name: "Emmanuel Kiprop",
      role: "Cybersecurity Analyst",
      company: "NetGuard Kenya",
      image: "EK",
      quote: "Ethical hacking training at Dazu Hub is highly professional. The structured labs simulated active cyber threats, which prepared me to clear my security certifications and land an amazing job."
    }
  ];

  // Auto play testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden selection:bg-green-100 selection:text-green-800">
      
      {/* 1. HERO SECTION - High-Fidelity Custom Portal Layout */}
      <section className="relative min-h-[90vh] flex items-center pt-8 pb-32 bg-[radial-gradient(#f0fdf4_1px,transparent_1px)] [background-size:24px_24px] overflow-hidden">
        
        {/* Subtle abstract background grids */}
        <div className="absolute top-10 right-10 w-32 h-32 opacity-20 bg-[radial-gradient(#15A24A_2px,transparent_2px)] [background-size:12px_12px] pointer-events-none hidden md:block"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 opacity-20 bg-[radial-gradient(#15A24A_2px,transparent_2px)] [background-size:12px_12px] pointer-events-none hidden md:block"></div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 w-full z-10 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
            >
              
              {/* Left Column: Text, Bullets, and Custom Action Buttons */}
              <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
                
                {/* Custom Green Arrow Subtitle */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-[2.5px] bg-[#15A24A] relative shrink-0">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border-t-2 border-r-2 border-[#15A24A]"></div>
                  </div>
                  <span className="text-[#15A24A] font-extrabold text-xs sm:text-sm tracking-widest uppercase">
                    {heroSlides[currentSlide].badge}
                  </span>
                </div>

                {/* Headline - "Online Education Feels Like Real Classroom" layout */}
                <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.12] font-sans">
                  <span className="block text-[#15A24A]">{heroSlides[currentSlide].titleAccent}</span>
                  <span className="block mt-1 sm:mt-2 text-slate-950">{heroSlides[currentSlide].title1}</span>
                </h1>

                {/* Bullet Indicators exactly as displayed in the screenshot */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1.5">
                  <div className="flex items-center gap-2 text-slate-800 text-xs sm:text-sm font-extrabold">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#15A24A] fill-green-50 shrink-0" />
                    <span>Get Certified</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 text-xs sm:text-sm font-extrabold">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#15A24A] fill-green-50 shrink-0" />
                    <span>Gain Job-ready Skills</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-800 text-xs sm:text-sm font-extrabold">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#15A24A] fill-green-50 shrink-0" />
                    <span>Great Life</span>
                  </div>
                </div>

                {/* Subheadline */}
                <p className="text-xs sm:text-sm md:text-base text-slate-500 font-semibold leading-relaxed max-w-lg">
                  {heroSlides[currentSlide].description}
                </p>
                
                {/* Two side-by-side action buttons exactly matching screenshot */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3">
                  <button
                    onClick={() => navigate('/apply')}
                    className="px-6 py-3.5 sm:px-8 sm:py-4 bg-[#15A24A] hover:bg-[#128a3e] text-white text-[11px] sm:text-xs font-black tracking-widest uppercase rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:-translate-y-0.5 flex items-center gap-2 focus:outline-none"
                  >
                    GET STARTED
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => navigate('/courses')}
                    className="px-6 py-3.5 sm:px-8 sm:py-4 bg-slate-950 hover:bg-slate-900 text-white text-[11px] sm:text-xs font-black tracking-widest uppercase rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:-translate-y-0.5 flex items-center gap-2 focus:outline-none"
                  >
                    OUR COURSES
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Campus Information Overlay */}
                <div className="pt-6 border-t border-slate-100 flex items-center gap-6 text-[11px] font-extrabold text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#15A24A] animate-pulse"></span>
                    Room 529 Physical Labs
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#15A24A] animate-pulse"></span>
                    Thika Town Campus
                  </span>
                </div>
              </div>

              {/* Right Column: Circular portrait of student with background ring and overlay stats */}
              <div className="lg:col-span-6 relative flex justify-center items-center py-6">
                
                {/* Portrait Circle frame with green border, exactly as per the image */}
                <div className="relative w-[280px] sm:w-[350px] md:w-[420px] aspect-square flex items-center justify-center">
                  
                  {/* Glowing Green circle border backframe */}
                  <div className="absolute inset-0 rounded-full border-[10px] sm:border-[14px] border-[#15A24A] pointer-events-none z-0"></div>
                  
                  {/* Decorative background dotted panels */}
                  <div className="absolute -top-6 -left-6 w-24 h-24 opacity-25 bg-[radial-gradient(#15A24A_3px,transparent_3px)] [background-size:12px_12px] pointer-events-none z-0"></div>
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 opacity-25 bg-[radial-gradient(#15A24A_3px,transparent_3px)] [background-size:12px_12px] pointer-events-none z-0"></div>

                  {/* Circular image cutout with thick white border shadow overlay */}
                  <div className="absolute inset-[12px] sm:inset-[16px] rounded-full overflow-hidden border-4 border-white shadow-lg z-10">
                    <img 
                      src={heroSlides[currentSlide].image} 
                      alt={heroSlides[currentSlide].imageAlt} 
                      className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                      style={{ objectPosition: heroSlides[currentSlide].imagePosition || "center" }}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Badge 1 (Trophy / Active Students) */}
                  <div className="absolute bottom-[10%] left-[-8%] bg-white border border-slate-100 px-3.5 py-2.5 sm:px-5 sm:py-3.5 rounded-2xl shadow-xl flex items-center gap-3 z-30 animate-[bounce_6s_infinite] select-none">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#15A24A]/10 text-[#15A24A] rounded-full flex items-center justify-center shrink-0">
                      <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.5]" />
                    </div>
                    <div className="text-left leading-none">
                      <span className="block text-sm sm:text-lg font-black text-slate-900">
                        <AnimatedCounter target={16500} />+
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-slate-500 font-bold tracking-tight mt-0.5 block">Active Students</span>
                    </div>
                  </div>

                  {/* Badge 2 (Video Play/Online Courses) */}
                  <div className="absolute top-[25%] right-[-8%] bg-white border border-slate-100 px-3.5 py-2.5 sm:px-5 sm:py-3.5 rounded-2xl shadow-xl flex items-center gap-3 z-30 animate-[bounce_8s_infinite] select-none">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center shrink-0">
                      <Play className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 fill-red-500 stroke-red-500 ml-0.5" />
                    </div>
                    <div className="text-left leading-none">
                      <span className="block text-sm sm:text-lg font-black text-slate-900">
                        <AnimatedCounter target={7500} />+
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-slate-500 font-bold tracking-tight mt-0.5 block">Video Courses</span>
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          </AnimatePresence>

          {/* Slider Controls and Navigation Dots */}
          <div className="absolute bottom-[-16px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
              className="p-2 rounded-full border border-slate-200 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 hover:text-[#15A24A] transition-all shadow-xs cursor-pointer focus:outline-none"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            
            <div className="flex gap-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                    index === currentSlide ? 'w-6 bg-[#15A24A]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
              className="p-2 rounded-full border border-slate-200 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 hover:text-[#15A24A] transition-all shadow-xs cursor-pointer focus:outline-none"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 2. VALUE PROPOSITIONS STRIP - 5 pillars exactly matching screenshot */}
      <section className="relative z-20 -mt-12 max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="bg-white border border-slate-100 rounded-3xl p-5 sm:py-7 sm:px-8 lg:px-10 shadow-xl grid grid-cols-1 divide-y divide-slate-100/60 sm:divide-y-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0 sm:gap-6 text-left">
          
          <div className="flex items-center gap-3.5 py-3 first:pt-0 sm:py-0 justify-start">
            <div className="p-2.5 sm:p-3 bg-[#15A24A]/10 text-[#15A24A] rounded-full shrink-0">
              <GraduationCap className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug tracking-tight">
              20k+ Online Courses
            </span>
          </div>

          <div className="flex items-center gap-3.5 py-3 sm:py-0 justify-start">
            <div className="p-2.5 sm:p-3 bg-[#15A24A]/10 text-[#15A24A] rounded-full shrink-0">
              <CheckCircle2 className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug tracking-tight">
              Lifetime Access
            </span>
          </div>

          <div className="flex items-center gap-3.5 py-3 sm:py-0 justify-start">
            <div className="p-2.5 sm:p-3 bg-[#15A24A]/10 text-[#15A24A] rounded-full shrink-0">
              <Briefcase className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug tracking-tight">
              Value For Money
            </span>
          </div>

          <div className="flex items-center gap-3.5 py-3 sm:py-0 justify-start">
            <div className="p-2.5 sm:p-3 bg-[#15A24A]/10 text-[#15A24A] rounded-full shrink-0">
              <Users className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug tracking-tight">
              Lifetime Support
            </span>
          </div>

          <div className="flex items-center gap-3.5 py-3 last:pb-0 sm:py-0 justify-start sm:col-span-2 md:col-span-1">
            <div className="p-2.5 sm:p-3 bg-[#15A24A]/10 text-[#15A24A] rounded-full shrink-0">
              <BookOpen className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug tracking-tight">
              Community Support
            </span>
          </div>

        </div>
      </section>

      {/* 2. STATS BAR SECTION */}
      <section className="bg-slate-50 border-y border-slate-100 py-12">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <span className="block text-4xl font-extrabold text-slate-950">
                <AnimatedCounter target={1200} />+
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                Students Trained
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-4xl font-extrabold text-slate-950">
                <AnimatedCounter target={14} />+
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                Practical Courses
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-4xl font-extrabold text-slate-950">
                <AnimatedCounter target={350} />+
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                Projects Completed
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-4xl font-extrabold text-slate-950">
                <AnimatedCounter target={25} />+
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                Industry Mentors
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR COURSES SECTION - Styled exactly like the EDURA image */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 text-center">
          
          {/* Subheading & Title matching EDURA layout */}
          <div className="max-w-2xl mx-auto space-y-3.5 mb-14 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#15A24A]/10 border border-[#15A24A]/20 rounded-full text-[#15A24A] font-extrabold text-[10px] sm:text-xs tracking-widest uppercase shadow-xs">
              <BookOpen className="h-3.5 w-3.5 stroke-[2.5]" />
              POPULAR COURSES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-950 font-sans leading-none pt-1">
              Our Popular Online Courses
            </h2>
          </div>

          {/* Interactive Category Filter Blocks exactly like the 4 tabs in the screenshot */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5 mb-14">
            
            {/* Filter 1: All Categories */}
            <button
              onClick={() => setActiveCategory('All')}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                activeCategory === 'All'
                  ? 'bg-[#15A24A] text-white border-[#15A24A] scale-[1.02]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#15A24A] hover:bg-slate-50'
              }`}
            >
              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                activeCategory === 'All' ? 'bg-white/20 text-white' : 'bg-slate-50 text-[#15A24A]'
              }`}>
                <Layers className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight">All Tracks</span>
                <span className={`text-[10px] font-bold ${activeCategory === 'All' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {coursesData.length} Courses
                </span>
              </div>
            </button>

            {/* Filter 2: Software & Web */}
            <button
              onClick={() => setActiveCategory('Software & Web')}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                activeCategory === 'Software & Web'
                  ? 'bg-[#15A24A] text-white border-[#15A24A] scale-[1.02]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#15A24A] hover:bg-slate-50'
              }`}
            >
              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                activeCategory === 'Software & Web' ? 'bg-white/20 text-white' : 'bg-slate-50 text-[#15A24A]'
              }`}>
                <Code2 className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight">Software & Web</span>
                <span className={`text-[10px] font-bold ${activeCategory === 'Software & Web' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {coursesData.filter(c => c.category === 'Software & Web').length} Courses
                </span>
              </div>
            </button>

            {/* Filter 3: AI & Data Science */}
            <button
              onClick={() => setActiveCategory('AI & Data Science')}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                activeCategory === 'AI & Data Science'
                  ? 'bg-[#15A24A] text-white border-[#15A24A] scale-[1.02]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#15A24A] hover:bg-slate-50'
              }`}
            >
              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                activeCategory === 'AI & Data Science' ? 'bg-white/20 text-white' : 'bg-slate-50 text-[#15A24A]'
              }`}>
                <Cpu className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight">AI & Data Sci</span>
                <span className={`text-[10px] font-bold ${activeCategory === 'AI & Data Science' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {coursesData.filter(c => c.category === 'AI & Data Science').length} Courses
                </span>
              </div>
            </button>

            {/* Filter 4: Security & Infrastructure */}
            <button
              onClick={() => setActiveCategory('Security & Infrastructure')}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                activeCategory === 'Security & Infrastructure'
                  ? 'bg-[#15A24A] text-white border-[#15A24A] scale-[1.02]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#15A24A] hover:bg-slate-50'
              }`}
            >
              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                activeCategory === 'Security & Infrastructure' ? 'bg-white/20 text-white' : 'bg-slate-50 text-[#15A24A]'
              }`}>
                <ShieldCheck className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight">Security & Infra</span>
                <span className={`text-[10px] font-bold ${activeCategory === 'Security & Infrastructure' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {coursesData.filter(c => c.category === 'Security & Infrastructure').length} Courses
                </span>
              </div>
            </button>

            {/* Filter 5: Creative & Marketing */}
            <button
              onClick={() => setActiveCategory('Creative & Marketing')}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-300 shadow-xs cursor-pointer focus:outline-none ${
                activeCategory === 'Creative & Marketing'
                  ? 'bg-[#15A24A] text-white border-[#15A24A] scale-[1.02]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#15A24A] hover:bg-slate-50'
              }`}
            >
              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                activeCategory === 'Creative & Marketing' ? 'bg-white/20 text-white' : 'bg-slate-50 text-[#15A24A]'
              }`}>
                <Palette className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs sm:text-sm font-extrabold tracking-tight">Creative & Mktg</span>
                <span className={`text-[10px] font-bold ${activeCategory === 'Creative & Marketing' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {coursesData.filter(c => c.category === 'Creative & Marketing').length} Courses
                </span>
              </div>
            </button>

          </div>

          {/* High-Fidelity Course Cards Grid - styled exactly as shown in the screenshot */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 text-left">
            {coursesData
              .filter(course => activeCategory === 'All' || course.category === activeCategory)
              .map((course, index) => {
                
                // Helper to map dynamic, robust details for premium visualization
                const getSpecDetails = (courseId: string) => {
                  switch(courseId) {
                    case 'python':
                      return { instructor: 'Kevin Perry', initials: 'KP', lectures: '08 Lectures', students: '120+ Students' };
                    case 'web-dev':
                      return { instructor: 'Max Alexix', initials: 'MA', lectures: '12 Lectures', students: '280+ Students' };
                    case 'software-dev':
                      return { instructor: 'Dazu Tutor', initials: 'DT', lectures: '24 Lectures', students: '420+ Students' };
                    case 'machine-learning':
                      return { instructor: 'Dr. Sarah Kim', initials: 'SK', lectures: '16 Lectures', students: '90+ Students' };
                    case 'data-analytics':
                      return { instructor: 'Alex Mercer', initials: 'AM', lectures: '10 Lectures', students: '180+ Students' };
                    case 'generative-ai':
                      return { instructor: 'Dazu AI Labs', initials: 'DA', lectures: '06 Lectures', students: '310+ Students' };
                    default:
                      return { instructor: 'Senior Faculty', initials: 'SF', lectures: '08 Lectures', students: '150+ Students' };
                  }
                };
                
                const specs = getSpecDetails(course.id);
                const weeksCount = course.duration.toUpperCase(); // e.g. "3 MONTHS" or "6 MONTHS"

                return (
                  <motion.div 
                    key={course.id}
                    onClick={() => navigate(`/apply?course=${encodeURIComponent(course.title)}`)}
                    className="group relative bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between h-full cursor-pointer hover:border-[#15A24A] transition-all duration-300 select-none shadow-xs"
                    id={`course-card-${course.id}`}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-4px" }}
                    whileHover={{ 
                      y: -6, 
                      boxShadow: "0 22px 30px -10px rgba(21, 162, 74, 0.12), 0 10px 15px -8px rgba(21, 162, 74, 0.05)" 
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 280,
                      damping: 22,
                      delay: (index % 4) * 0.05
                    }}
                  >
                    
                    {/* Image Container with Red Overlay Ribbon Tag */}
                    <div className="relative h-28 sm:h-48 w-full overflow-hidden bg-slate-100 shrink-0">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Red ribbon/tag on top-left of image exactly as in the design */}
                      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-red-600 text-white font-black text-[7px] sm:text-[9px] tracking-widest px-2 py-1 sm:px-3 sm:py-1.5 rounded-md shadow-md uppercase select-none z-10">
                        {weeksCount}
                      </div>

                      {/* Course Track Category Tag on top-right */}
                      <span className="absolute top-2 right-2 sm:top-4 sm:right-4 text-[7px] sm:text-[9px] font-extrabold text-white bg-[#15A24A] px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-md uppercase tracking-widest shadow-xs">
                        {course.category.split(' ')[0]}
                      </span>
                    </div>

                    {/* Card Content Elements */}
                    <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                      
                      <div className="space-y-2 sm:space-y-3">
                        
                        {/* Rating row with stars and score matching design layout */}
                        <div className="flex flex-wrap items-center gap-1 text-xs">
                          <div className="flex items-center text-amber-500 gap-0.5">
                            <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                            <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current hidden sm:inline" />
                            <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current hidden sm:inline" />
                            <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current hidden sm:inline" />
                            <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current hidden sm:inline" />
                          </div>
                          <span className="font-extrabold text-slate-800 text-[10px] sm:text-[11px] ml-0.5">
                            {course.rating.toFixed(1)}
                          </span>
                          <span className="text-slate-400 font-bold text-[10px] sm:text-[11px]">
                            ({course.ratingCount})
                          </span>
                        </div>

                        {/* Title in heavy bold black typography */}
                        <h3 className="font-black text-slate-900 text-sm sm:text-base tracking-tight leading-tight group-hover:text-[#15A24A] transition-colors duration-200 line-clamp-1">
                          {course.title}
                        </h3>

                        {/* Spec horizontal details matching the labels in the screenshot */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] sm:text-[11px] font-extrabold text-slate-500 pt-0.5 pb-0.5">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#15A24A] stroke-[2.5]" />
                            {specs.lectures.replace(' Lectures', ' Lec')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#15A24A] stroke-[2.5]" />
                            {specs.students}
                          </span>
                        </div>

                      </div>

                      {/* Footer: Instructor details and tuition price as shown in the design */}
                      <div className="pt-2 sm:pt-4 border-t border-slate-100 flex flex-col xs:flex-row xs:items-center justify-between gap-2 shrink-0">
                        
                        {/* Instructor Info */}
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-black text-[#15A24A] text-[9px] sm:text-xs uppercase shadow-xs">
                            {specs.initials}
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-black text-slate-700 tracking-tight leading-none truncate max-w-[60px] xs:max-w-[80px]">
                            {specs.instructor.split(' ')[0]}
                          </span>
                        </div>

                        {/* Price label value in bold green */}
                        <div className="text-left xs:text-right">
                          <span className="block text-[7px] sm:text-[8px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">TUITION</span>
                          <span className="text-[#15A24A] font-extrabold text-[10px] sm:text-sm tracking-tight">
                            {course.price}
                          </span>
                        </div>

                      </div>

                    </div>
                  </motion.div>
                );
              })}
          </div>

          {/* VIEW ALL COURSES center bottom button */}
          <div className="mt-14 flex justify-center">
            <button
              onClick={() => navigate('/courses')}
              className="flex items-center gap-2 px-8 py-4 bg-[#15A24A] hover:bg-[#128a3e] text-white text-xs font-black tracking-widest uppercase rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:-translate-y-0.5 focus:outline-none"
            >
              VIEW ALL COURSES
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 4 Core Features Row below the cards - Matches the design perfectly */}
          <div className="mt-20 pt-12 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-green-50 text-[#15A24A] rounded-xl shrink-0 border border-green-100">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 text-sm">Hands-on Projects</h4>
                <p className="text-slate-500 text-xs mt-1 font-medium leading-normal">Build real-world projects.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-green-50 text-[#15A24A] rounded-xl shrink-0 border border-green-100">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 text-sm">Industry Recognized</h4>
                <p className="text-slate-500 text-xs mt-1 font-medium leading-normal">Get certified and boost your career.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-green-50 text-[#15A24A] rounded-xl shrink-0 border border-green-100">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 text-sm">Expert Mentors</h4>
                <p className="text-slate-500 text-xs mt-1 font-medium leading-normal">Learn from industry professionals.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-green-50 text-[#15A24A] rounded-xl shrink-0 border border-green-100">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 text-sm">Flexible Learning</h4>
                <p className="text-slate-500 text-xs mt-1 font-medium leading-normal">Study at your own pace.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. PHYSICAL LAB OVERVIEW & LIFE AT CAMPUS */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Interactive representation of Thika Campus Room 529 */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#15A24A] text-xs font-extrabold uppercase tracking-widest px-3 py-1 bg-green-50 border border-green-100 rounded-full">
                Physical Campus Environment
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-950">
                Our Physical Lab in Thika Town
              </h2>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Step into <strong>Room 529</strong>, our modern, fully-equipped development space located in the heart of Thika Town. Meet other passionate coders, work under professional mentorship, and access our elite local server infrastructure.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2 text-slate-700 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-[#15A24A] shrink-0 mt-0.5" />
                  <span>High-speed fiber optic connection optimized for AWS, Vercel & Firebase deployments.</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-[#15A24A] shrink-0 mt-0.5" />
                  <span>Ergonomic software workstations paired with external development test screens.</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-[#15A24A] shrink-0 mt-0.5" />
                  <span>Interactive presentation screens for weekly group code reviews & presentation sessions.</span>
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  onClick={() => navigate('/about')}
                  className="px-6 py-3 text-xs font-bold bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-md transition-colors cursor-pointer"
                >
                  Explore Campus Tour
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3 text-xs font-bold text-white bg-[#15A24A] hover:bg-[#128a3e] rounded-md transition-colors cursor-pointer"
                >
                  Visit Room 529
                </button>
              </div>
            </div>

            {/* Right side: visual mock representing student lab layout */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-8 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h3 className="text-xs uppercase tracking-widest font-extrabold text-slate-400">Campus Facilities</h3>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#15A24A] bg-green-50 px-2.5 py-0.5 rounded-full border border-green-100">Room 529 Active</span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-slate-100 rounded-xl p-4 text-left space-y-2">
                    <div className="p-2 bg-green-50 text-[#15A24A] rounded-lg w-fit">
                      <Laptop className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-extrabold text-xs text-slate-950">Modern Workstations</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-normal">Equipped with external dual-monitors and comfortable developer seating.</p>
                  </div>
                  <div className="border border-slate-100 rounded-xl p-4 text-left space-y-2">
                    <div className="p-2 bg-green-50 text-[#15A24A] rounded-lg w-fit">
                      <Cpu className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-extrabold text-xs text-slate-950">Local Lab Servers</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-normal">Deploy and test your full-stack software safely inside our local subnets.</p>
                  </div>
                  <div className="border border-slate-100 rounded-xl p-4 text-left space-y-2">
                    <div className="p-2 bg-green-50 text-[#15A24A] rounded-lg w-fit">
                      <Wifi className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-extrabold text-xs text-slate-950">High-Speed Optic</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-normal">Fiber internet access ensuring immediate cloud deployments and research.</p>
                  </div>
                  <div className="border border-slate-100 rounded-xl p-4 text-left space-y-2">
                    <div className="p-2 bg-green-50 text-[#15A24A] rounded-lg w-fit">
                      <Tv className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-extrabold text-xs text-slate-950">Interactive Screens</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-normal">Used for live code walkthroughs, design sprints, and slide reviews.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-slate-100 rounded-xl p-4 text-center">
                    <span className="block text-2xl font-extrabold text-slate-950">98.4%</span>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Placement rate</span>
                  </div>
                  <div className="border border-slate-100 rounded-xl p-4 text-center">
                    <span className="block text-2xl font-extrabold text-slate-950">250+</span>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Live Portfolios</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION (ALUMNI OUTCOMES) */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          
          {/* Video Testimonials Section */}
          <div className="text-center mb-16">
            <span className="text-[#15A24A] text-xs uppercase tracking-widest font-extrabold px-3 py-1 bg-green-50 border border-green-100 rounded-full inline-block">
              Alumni Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight flex items-center justify-center gap-2.5 mt-4">
              <span className="inline-block p-1.5 bg-green-50 text-[#15A24A] rounded-lg border border-green-100">
                <Play className="h-5 w-5 fill-[#15A24A]" />
              </span>
              Video Testimonials
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-lg mx-auto mt-3">
              Watch Dazu Hub Alumni Share Their Learning Experience
            </p>
          </div>

          {/* 4 Video Testimonial placeholders - 2 per row for uniformity */}
          <div className="grid grid-cols-2 gap-3 sm:gap-8 max-w-5xl mx-auto px-1 sm:px-0">
            {videoTestimonials.map((video) => (
              <div 
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className="group relative rounded-xl sm:rounded-2xl overflow-hidden border-2 border-slate-950 cursor-pointer transition-all duration-200 hover:-translate-y-1 active:translate-y-0 select-none"
                style={{ aspectRatio: '16/16.38' }}
              >
                {/* Thumbnail Cover styling */}
                <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-2 sm:p-6 text-center">
                  
                  {/* YouTube Thumbnail Preview Image */}
                  <img 
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={`${video.name} video preview`}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Dark gradient mask for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent transition-colors duration-200"></div>
 
                  {/* Green Centered Play button */}
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[#15A24A] text-white rounded-full flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform border border-white/20 shrink-0">
                    <Play className="h-2.5 w-2.5 sm:h-4 sm:w-4 fill-white ml-0.5" />
                  </div>
 
                  {/* Overlay info at bottom */}
                  <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-4 sm:left-4 sm:right-4 text-left z-10 bg-black/60 backdrop-blur-xs p-1.5 sm:p-3 rounded-lg sm:rounded-xl border border-white/10">
                    <span className="text-[7px] sm:text-[9px] font-extrabold uppercase tracking-widest text-green-300 block mb-0.5 truncate">
                      {video.track}
                    </span>
                    <h4 className="text-[9px] sm:text-sm font-extrabold text-white leading-tight truncate">
                      {video.name}
                    </h4>
                    <div className="flex items-center justify-between text-[8px] sm:text-[10px] text-slate-300 font-semibold mt-0.5 sm:mt-1">
                      <p className="truncate mr-2 hidden xs:block">{video.title}</p>
                      <span className="flex items-center gap-0.5 sm:gap-1 shrink-0 bg-white/10 px-1 sm:px-1.5 py-0.5 rounded-xs">
                        <Clock className="h-2 w-2 sm:h-3 sm:w-3" />
                        {video.duration}
                      </span>
                    </div>
                  </div>
 
                </div>
              </div>
            ))}
          </div>

          {/* Student Success Stories Section */}
          <div className="max-w-2xl mx-auto space-y-4 text-center mt-24 mb-16">
            <span className="text-[#15A24A] text-xs uppercase tracking-widest font-extrabold">
              Proven Outcomes
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-950">
              Student Success Stories
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-lg mx-auto">
              Read how Dazu Hub alumni launched their high-growth technology careers right here in Thika.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Active Testimonial Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 text-left relative overflow-hidden">
              <span className="absolute top-8 right-8 text-8xl font-serif text-slate-200/50 select-none">“</span>
              <div className="space-y-6 relative z-10">
                <p className="text-base sm:text-lg text-slate-700 italic font-medium leading-relaxed">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="h-12 w-12 bg-[#15A24A] rounded-full flex items-center justify-center text-white font-extrabold text-sm tracking-wide">
                    {testimonials[activeTestimonial].image}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-950">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
                      {testimonials[activeTestimonial].role} at <span className="text-[#15A24A] font-bold">{testimonials[activeTestimonial].company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Pagination Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeTestimonial === idx ? 'w-8 bg-[#15A24A]' : 'w-2.5 bg-slate-200'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  ></button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="p-2.5 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg text-slate-700 cursor-pointer transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                  className="p-2.5 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg text-slate-700 cursor-pointer transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. CALL TO ACTION (CTA) SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="bg-[#0F172A] text-white rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-32 h-32 border-b border-r border-slate-900 opacity-20 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 border-t border-l border-slate-900 opacity-20 pointer-events-none"></div>

            <div className="space-y-8 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight font-sans">
                Start Your Technology Career Today
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed">
                Unlock practical high-income skills, build world-class portfolios, and graduate with industry-recognized certificates. Visit our physical lab in Thika Town.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => navigate('/apply')}
                  className="w-full sm:w-auto px-8 py-3.5 text-xs font-bold tracking-widest text-white bg-[#15A24A] hover:bg-[#128a3e] rounded-md transition-all duration-200 text-center cursor-pointer shadow-md"
                >
                  APPLY NOW
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto px-8 py-3.5 text-xs font-bold tracking-widest text-white bg-transparent hover:bg-slate-900 border border-slate-800 rounded-md transition-all duration-200 text-center cursor-pointer"
                >
                  CONTACT US
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OVERVIEW VIDEO MODAL DIALOG */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-sm sm:max-w-md overflow-hidden relative flex flex-col aspect-[9/16] shadow-2xl animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950 text-white shrink-0">
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-widest text-[#15A24A] font-extrabold">OVERVIEW</span>
                <h3 className="font-extrabold text-xs sm:text-sm text-slate-100 font-sans tracking-tight">Dazu Hub Tech Institute</h3>
              </div>
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Embedded overview video / presentation */}
            <div className="relative flex-1 bg-black">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/C_DaXqajluk?autoplay=1&modestbranding=1&rel=0"
                title="Dazu Hub Overview Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

          </div>
        </div>
      )}

      {activeVideo && (
        <VideoPlayerModal 
          video={activeVideo} 
          onClose={() => setActiveVideo(null)} 
        />
      )}

    </div>
  );
}
