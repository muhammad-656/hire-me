import React, { useState, useEffect } from 'react';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [typedText, setTypedText] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 300);
      
      const sections = ['hero', 'experience', 'skills', 'portfolio', 'contact', 'testimonials'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const text = "Passionate about building scalable web applications and creating exceptional user experiences.";
    let index = 0;
    const timer = setInterval(() => {
      if (index <= text.length) {
        setTypedText(text.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Alex-Thompson-CV.pdf';
    link.click();
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus(''), 5000);
  };

  const portfolioProjects = [
    {
      id: 1,
      title: 'Stripe Payment Dashboard',
      description: 'Real-time payment analytics dashboard with advanced filtering and reporting features',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      category: 'Web Development',
      tags: ['React', 'TypeScript', 'D3.js']
    },
    {
      id: 2,
      title: 'Airbnb Host Mobile App',
      description: 'Cross-platform mobile application for property management and guest communication',
      image: 'https://images.unsplash.com/photo-1512941937309-425c7e9ecb32?w=400&h=250&fit=crop',
      category: 'Mobile Apps',
      tags: ['React Native', 'Firebase', 'Redux']
    },
    {
      id: 3,
      title: 'Spotify Analytics Platform',
      description: 'Music analytics and visualization platform for artists and labels',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=250&fit=crop',
      category: 'UI/UX Design',
      tags: ['Vue.js', 'Chart.js', 'Node.js']
    },
    {
      id: 4,
      title: 'E-commerce Marketplace',
      description: 'Full-stack marketplace platform with multi-vendor support and payment integration',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop',
      category: 'Web Development',
      tags: ['Next.js', 'PostgreSQL', 'Stripe']
    },
    {
      id: 5,
      title: 'Fitness Tracking App',
      description: 'AI-powered fitness app with personalized workout plans and progress tracking',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      category: 'Mobile Apps',
      tags: ['Flutter', 'TensorFlow', 'AWS']
    },
    {
      id: 6,
      title: 'Design System Components',
      description: 'Reusable UI component library with comprehensive design tokens and documentation',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop',
      category: 'UI/UX Design',
      tags: ['Storybook', 'Figma', 'CSS']
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? portfolioProjects 
    : portfolioProjects.filter(project => project.category === activeFilter);

  const categories = ['All', 'Web Development', 'Mobile Apps', 'UI/UX Design'];

  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm shadow-lg' : 'bg-white dark:bg-gray-800 shadow-md'}`}>
        {/* ... */}
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">HireMe</h1>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-6">
            <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'hero' ? 'text-blue-500 font-semibold' : ''}`}>Home</a></li>
            <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'experience' ? 'text-blue-500 font-semibold' : ''}`}>Experience</a></li>
            <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'skills' ? 'text-blue-500 font-semibold' : ''}`}>Skills</a></li>
            <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'portfolio' ? 'text-blue-500 font-semibold' : ''}`}>Portfolio</a></li>
            <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'testimonials' ? 'text-blue-500 font-semibold' : ''}`}>Testimonials</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className={`transition-colors hover:text-blue-500 ${activeSection === 'contact' ? 'text-blue-500 font-semibold' : ''}`}>Contact</a></li>
          </ul>
          
          <div className="flex items-center space-x-4">
            <a href="/login" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
              Login
            </a>
            <a href="/signup" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              Sign Up
            </a>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-110">
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            {/* Mobile menu button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              <span className="text-xl">{mobileMenuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <div className="px-4 py-2 space-y-2 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'hero' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Home</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'experience' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Experience</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'skills' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Skills</a>
            <a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'portfolio' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Portfolio</a>
            <a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'testimonials' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Testimonials</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className={`block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${activeSection === 'contact' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 font-semibold' : ''}`}>Contact</a>
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <a href="/login" className="block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">Login</a>
              <a href="/signup" className="block py-2 px-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">Sign Up</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="py-20 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="relative inline-block mb-6">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" alt="Profile" className="w-32 h-32 rounded-full mx-auto shadow-2xl border-4 border-white/50 hover:scale-105 transition-transform duration-300" />
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white animate-pulse"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-2 animate-fade-in">Alex Thompson</h2>
          <p className="text-xl md:text-2xl mb-4 opacity-90">Senior Full Stack Developer</p>
          <p className="mt-4 max-w-2xl mx-auto text-lg opacity-80 leading-relaxed">
            {typedText}
            <span className="animate-pulse">|</span>
          </p>
          <p className="mt-2 max-w-2xl mx-auto text-lg opacity-80 leading-relaxed">8+ years of experience in React, Node.js, and cloud architecture.</p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollToSection('contact')} className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Get In Touch
            </button>
            <button onClick={downloadCV} className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300">
              Download CV
            </button>
          </div>
          
          <div className="mt-12 flex justify-center space-x-6">
            <a href="#" className="text-white/80 hover:text-white transform hover:scale-110 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="#" className="text-white/80 hover:text-white transform hover:scale-110 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
              <a href="#" className="text-white/80 hover:text-white transform hover:scale-110 transition-all duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-gray-100 dark:text-gray-900" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">Experience & Education</h3>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-500 h-full"></div>
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h4 className="text-xl font-semibold">Senior Full Stack Developer</h4>
                    <p className="text-blue-500 font-medium">Stripe</p>
                    <p className="text-gray-600 dark:text-gray-400">2022 - Present</p>
                    <p className="mt-2">Leading development of payment processing APIs and dashboard applications using React, Node.js, and TypeScript. Reduced API response time by 40%.</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="w-1/2 pl-8"></div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h4 className="text-xl font-semibold">Full Stack Developer</h4>
                    <p className="text-blue-500 font-medium">Airbnb</p>
                    <p className="text-gray-600 dark:text-gray-400">2020 - 2022</p>
                    <p className="mt-2">Built and maintained booking flow features and host management tools. Implemented real-time notifications and improved mobile experience.</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h4 className="text-xl font-semibold">Frontend Developer</h4>
                    <p className="text-blue-500 font-medium">Spotify</p>
                    <p className="text-gray-600 dark:text-gray-400">2018 - 2020</p>
                    <p className="mt-2">Developed music player interface and playlist management features. Optimized performance for 100M+ active users.</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="w-1/2 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">⚛️</span>
                <h4 className="text-xl font-semibold">React</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-blue-500 h-4 rounded-full animate-pulse" style={{width: '95%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">95%</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">🟢</span>
                <h4 className="text-xl font-semibold">Node.js</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-green-500 h-4 rounded-full animate-pulse" style={{width: '90%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">90%</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">🐍</span>
                <h4 className="text-xl font-semibold">Python</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-yellow-500 h-4 rounded-full animate-pulse" style={{width: '85%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">85%</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">💾</span>
                <h4 className="text-xl font-semibold">MongoDB</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-green-600 h-4 rounded-full animate-pulse" style={{width: '80%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">80%</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">☁️</span>
                <h4 className="text-xl font-semibold">AWS</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-orange-500 h-4 rounded-full animate-pulse" style={{width: '80%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">80%</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">🎨</span>
                <h4 className="text-xl font-semibold">Tailwind CSS</h4>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                <div className="bg-teal-500 h-4 rounded-full animate-pulse" style={{width: '95%'}}></div>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">95%</p>
            </div>
          </div>
        </div>
      </section>
      <section id="portfolio" className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">Portfolio</h3>
          <div className="flex justify-center mb-6 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded mr-2 mb-2 transition-colors ${
                  activeFilter === category
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 group">
                <div className="relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-4">
                  <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <div>
                      {project.tags.map((tag, index) => (
                        <span key={index} className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mr-2">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="text-blue-500 hover:text-blue-600 font-semibold text-sm">View Project →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-10">Testimonials</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold">Sarah Johnson</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">CEO, Stripe</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic">"Alex is an exceptional developer who delivered our payment dashboard project on time and exceeded our expectations. His technical skills and attention to detail are outstanding."</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold">Michael Chen</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Product Manager, Airbnb</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic">"Working with Alex was a fantastic experience. He's proactive, skilled, and always ready to go the extra mile to ensure project success."</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold">Emily Davis</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">CTO, Spotify</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic">"Alex's expertise in React and Node.js helped us build a scalable application that handles millions of users seamlessly. Highly recommended!"</p>
              </div>
            </div>
          </div>
        </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">Get In Touch</h3>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-4">Contact Information</h4>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="mr-3">📧</span>
                    <span>alex.thompson@example.com</span>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-3">📱</span>
                    <span>+1 (415) 555-0123</span>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-3">📍</span>
                    <span>San Francisco, CA</span>
                  </div>
                </div>
                <div className="mt-6">
                  <h5 className="font-semibold mb-3">Follow Me</h5>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-4">Send Me a Message</h4>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white"
                    />
                  </div>
                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your Message"
                      required
                      rows="4"
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
                  >
                    Send Message
                  </button>
                </form>
                {formStatus && (
                  <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-center">
                    {formStatus}
                  </div>
                )}
        </div>
      </div>
    
  </div>
</div>
</section>
<section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-800">
<div className="container mx-auto px-4">
  <h3 className="text-3xl font-bold text-center mb-10">Testimonials</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
      <div className="flex items-center mb-4">
        <img src="https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
        <div>
          <h4 className="font-semibold">Sarah Johnson</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">CEO, Stripe</p>
        </div>
      </div>
      <div className="flex mb-2">
        {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
      </div>
      <p className="text-gray-700 dark:text-gray-300 italic">"Alex is an exceptional developer who delivered our payment dashboard project on time and exceeded our expectations. His technical skills and attention to detail are outstanding."</p>
    </div>
    <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
      <div className="flex items-center mb-4">
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
        <div>
          <h4 className="font-semibold">Michael Chen</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">Product Manager, Airbnb</p>
        </div>
      </div>
      <div className="flex mb-2">
        {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
      </div>
      <p className="text-gray-700 dark:text-gray-300 italic">"Working with Alex was a fantastic experience. He's proactive, skilled, and always ready to go the extra mile to ensure project success."</p>
    </div>
    <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
      <div className="flex items-center mb-4">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face" alt="Client" className="w-12 h-12 rounded-full mr-4" />
        <div>
          <h4 className="font-semibold">Emily Davis</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">CTO, Spotify</p>
        </div>
      </div>
      <div className="flex mb-2">
        {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}
      </div>
      <p className="text-gray-700 dark:text-gray-300 italic">"Alex's expertise in React and Node.js helped us build a scalable application that handles millions of users seamlessly. Highly recommended!"</p>
    </div>
  </div>
</div>
</section>

{/* Contact Section */}
<section id="contact" className="py-20 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
  <div className="container mx-auto px-4">
    <h3 className="text-3xl font-bold text-center mb-10">Get In Touch</h3>
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
          <h4 className="text-xl font-semibold mb-4">Contact Information</h4>
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="mr-3">📧</span>
              <span>alex.thompson@example.com</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">📱</span>
              <span>+1 (415) 555-0123</span>
            </div>
            <div className="flex items-center">
              <span className="mr-3">📍</span>
              <span>San Francisco, CA</span>
            </div>
          </div>
          <div className="mt-6">
            <h5 className="font-semibold mb-3">Follow Me</h5>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
          <h4 className="text-xl font-semibold mb-4">Send Me a Message</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white"
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your Message"
                required
                rows="4"
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:border-white/50 placeholder-white/70 text-white resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
          {formStatus && (
            <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-center">
              {formStatus}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
</section>
{/* Scroll to Top Button */}
{showScrollTop && (
  <button
    onClick={scrollToTop}
    className="fixed bottom-8 right-8 bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transform hover:scale-110 transition-all duration-300 z-40"
    aria-label="Scroll to top"
  >
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  </button>
)}
</div>
);
};

export default App;