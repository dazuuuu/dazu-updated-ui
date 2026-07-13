import React, { useState } from 'react';
import { useRouter, Link } from '../router';
import { 
  Menu, 
  X, 
  User, 
  Phone, 
  Search, 
  ShoppingCart, 
  Bell, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';

export default function Navbar() {
  const { path, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { name: 'HOME', path: '/' },
    { name: 'COURSES', path: '/courses' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'BLOGS', path: '/blog' },
    { name: 'CONTACTS', path: '/contact' },
  ];

  const handleApplyClick = () => {
    setMobileMenuOpen(false);
    navigate('/apply');
  };

  const handleLoginClick = () => {
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 shadow-xs">
      {/* Top Contact Bar - Styled exactly like the EDURA image */}
      <div className="bg-[#0B3016] border-b border-green-950/20 text-white text-[11px] font-bold py-2.5 hidden md:block">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-slate-100">
              <Phone className="h-3.5 w-3.5 text-[#15A24A]" />
              <a href="tel:+254750116600" className="hover:text-[#22C55E] transition-colors">
                +254 750 116600
              </a>
            </div>
            <div className="flex items-center gap-2 text-slate-100">
              <Mail className="h-3.5 w-3.5 text-[#15A24A]" />
              <a href="mailto:info@dahuzub.co.ke" className="hover:text-[#22C55E] transition-colors">
                info@dahuzub.co.ke
              </a>
            </div>
            <div className="flex items-center gap-2 text-slate-100">
              <Clock className="h-3.5 w-3.5 text-[#15A24A]" />
              <span>Mon - Sat 8.00 - 17.00</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-slate-300 font-semibold text-[10px]">Follow Us :</span>
              <a href="#" className="hover:text-[#22C55E] transition-colors"><Facebook className="h-3 w-3" /></a>
              <a href="#" className="hover:text-[#22C55E] transition-colors"><Twitter className="h-3 w-3" /></a>
              <a href="#" className="hover:text-[#22C55E] transition-colors"><Linkedin className="h-3 w-3" /></a>
              <a href="#" className="hover:text-[#22C55E] transition-colors"><Youtube className="h-3 w-3" /></a>
            </div>
            <div className="h-3.5 w-[1px] bg-green-800/60"></div>
            <button 
              onClick={handleLoginClick} 
              className="flex items-center gap-1.5 hover:text-[#22C55E] transition-colors text-white font-extrabold cursor-pointer focus:outline-none"
            >
              <User className="h-3.5 w-3.5 text-[#15A24A]" />
              Login / Register
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo - Matches image perfectly */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            id="nav-logo"
          >
            <img 
              src="https://i.ibb.co/fzfZFtGc/223025.jpg" 
              alt="Dazu Hub Logo" 
              className="h-11 w-11 md:h-14 md:w-14 rounded-lg object-cover shrink-0 transition-transform duration-300 group-hover:scale-105" 
              referrerPolicy="no-referrer"
            />
            <div className="text-left font-sans leading-none">
              <div className="text-lg md:text-2xl font-extrabold text-slate-950 tracking-tight flex items-baseline">
                Dazu<span className="text-[#15A24A] ml-0.5 md:ml-1">hub</span>
              </div>
              <div className="text-[9px] md:text-[10px] text-slate-500 font-extrabold tracking-tight mt-0.5 md:mt-1">
                Institute
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {menuItems.map((item) => {
              const isActive = path === item.path || (item.path !== '/' && path.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  id={`nav-link-${item.name.toLowerCase()}`}
                  className={`relative py-2 text-[11px] font-extrabold tracking-widest transition-colors duration-200 hover:text-[#15A24A] ${
                    isActive ? 'text-slate-900' : 'text-slate-600'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-[-10px] left-0 right-0 h-[3px] bg-[#15A24A] rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Utilities: Search, Cart, Bell, and Contact Button */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-5">
            {/* Search Bar matching image layout */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-50 border border-slate-200 rounded-full pl-3.5 pr-1.5 py-1 max-w-[150px] xl:max-w-[180px]">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-[11px] text-slate-800 focus:outline-none w-full placeholder:text-slate-400 font-semibold"
              />
              <button type="submit" className="p-1 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full transition-colors cursor-pointer focus:outline-none">
                <Search className="h-3 w-3" />
              </button>
            </form>

            {/* Shopping Cart & Alerts */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/courses')} 
                className="relative p-2 text-slate-700 hover:text-[#15A24A] hover:bg-slate-50 rounded-full transition-colors cursor-pointer focus:outline-none"
                aria-label="View courses cart"
              >
                <ShoppingCart className="h-4.5 w-4.5 stroke-[2]" />
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#15A24A] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">2</span>
              </button>
              <button 
                className="relative p-2 text-slate-700 hover:text-[#15A24A] hover:bg-slate-50 rounded-full transition-colors cursor-pointer focus:outline-none"
                aria-label="View notifications"
              >
                <Bell className="h-4.5 w-4.5 stroke-[2]" />
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#15A24A] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">0</span>
              </button>
            </div>

            {/* Solid Contact Us Green Button */}
            <button
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#15A24A] hover:bg-[#128a3e] text-white text-xs font-extrabold tracking-wider rounded-lg transition-all duration-200 shadow-sm cursor-pointer focus:outline-none hover:-translate-y-0.5"
            >
              CONTACT US
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-[#15A24A] rounded-xl focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              id="nav-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Slide Menu - Elegant simple list interface */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white shadow-xl animate-fade-in">
          <div className="px-5 py-6 space-y-4">
            
            {/* Nav List */}
            <div className="bg-slate-50 rounded-2xl p-2 space-y-1">
              {menuItems.map((item) => {
                const isActive = path === item.path || (item.path !== '/' && path.startsWith(item.path));
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate(item.path);
                    }}
                    className={`block w-full text-left px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                      isActive 
                        ? 'text-[#15A24A] bg-[#15A24A]/10 font-black' 
                        : 'text-slate-700 hover:text-[#15A24A] hover:bg-white'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Mobile Actions Container */}
            <div className="space-y-3.5 pt-2">
              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-1.5 py-1.5">
                <input 
                  type="text" 
                  placeholder="Search courses..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-slate-800 focus:outline-none w-full placeholder:text-slate-400 font-semibold"
                />
                <button type="submit" className="p-2 bg-[#15A24A] text-white rounded-lg transition-colors cursor-pointer">
                  <Search className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Grid of secondary actions */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+254750116600"
                  className="py-3 text-center text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#15A24A]" />
                  Call Us
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLoginClick();
                  }}
                  className="py-3 text-center text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  <User className="h-3.5 w-3.5 text-slate-500" />
                  Account
                </button>
              </div>

              {/* Primary Apply Action */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleApplyClick();
                }}
                className="w-full py-3.5 text-center text-xs font-black tracking-widest text-white bg-[#15A24A] hover:bg-[#128a3e] rounded-xl transition-all duration-200 uppercase shadow-sm"
              >
                APPLY FOR ADMISSION
              </button>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
}

