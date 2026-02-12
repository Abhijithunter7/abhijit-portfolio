import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, Code, Database, Server, Shield, Medal, 
  Rocket, Dumbbell, Palette, Map, Mail, Phone, 
  Linkedin, ChevronDown, ChevronRight, Cpu, Network
} from 'lucide-react';

// --- CUSTOM HOOKS ---

// Hook for typing effect
const useTypewriter = (words, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1500) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
};

// Hook for scroll animations
const useScrollReveal = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return [ref, isVisible];
};

// --- COMPONENTS ---

// 1. Interactive Neural Network Canvas Background
const NetworkBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const mouse = { x: null, y: null, radius: 150 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.addEventListener('mousemove', (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
      }

      draw() {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.8)'; // Cyan-400
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        // Normal movement
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x >= canvas.width || this.x <= 0) this.vx = -this.vx;
        if (this.y >= canvas.height || this.y <= 0) this.vy = -this.vy;

        // Mouse interaction
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          let directionX = forceDirectionX * force * this.density;
          let directionY = forceDirectionY * force * this.density;

          if (distance < mouse.radius) {
            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 15000;
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Draw connections
        for (let j = i; j < particles.length; j++) {
          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${1 - distance/100})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-[-1] bg-slate-950" />;
};

// 2. Animated Reveal Section Wrapper
const RevealSection = ({ children, className = '', delay = 0 }) => {
  const [ref, isVisible] = useScrollReveal();
  
  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// 3. Main App Component
export default function App() {
  const heroRoles = [
    "a problem-solver driven by building real AI systems",
    "an AI practitioner",
    "focused on scalable and intelligent solutions",
    "a disciplined learner",
    "an M.Sc. AI Candidate"
  ];
  const typedRole = useTypewriter(heroRoles);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
      <NetworkBackground />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <Cpu className="text-cyan-400" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              AR.
            </span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['About', 'Education', 'Skills', 'Certifications', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="min-h-screen flex flex-col justify-center items-center relative px-6 text-center pt-20">
        <RevealSection>
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-semibold tracking-wide backdrop-blur-sm">
            Available for Opportunities
          </div>
        </RevealSection>
        
        <RevealSection delay={200}>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Abhijit Raul</span>
          </h1>
        </RevealSection>

        <RevealSection delay={400}>
          <div className="text-2xl md:text-4xl font-light text-slate-400 mb-8 h-12">
            I am <span className="font-semibold text-slate-200">{typedRole}</span><span className="animate-pulse text-cyan-400">|</span>
          </div>
        </RevealSection>

        <RevealSection delay={600}>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed mb-10">
            Building and deploying scalable Artificial Intelligence models. 
            Focused on the intersection of deep learning, NLP, and foundation models.
          </p>
        </RevealSection>

        <RevealSection delay={800}>
          <div className="flex gap-4">
            <button onClick={() => scrollToSection('contact')} className="px-8 py-3 rounded-full bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-1">
              Get in Touch
            </button>
            <button onClick={() => scrollToSection('about')} className="px-8 py-3 rounded-full border border-slate-600 bg-slate-900/50 hover:bg-slate-800 transition-all backdrop-blur-sm flex items-center gap-2 hover:-translate-y-1">
              Explore Resume <ChevronDown size={18} />
            </button>
          </div>
        </RevealSection>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32">
        
        {/* About Section */}
        <section id="about" className="scroll-mt-24">
          <RevealSection>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-gradient-to-r from-transparent to-cyan-500 flex-1"></div>
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <Brain className="text-cyan-400" size={32} /> Professional Summary
              </h2>
              <div className="h-px bg-gradient-to-l from-transparent to-cyan-500 flex-1"></div>
            </div>
            
            <div className="bg-slate-900/50 border border-white/10 p-8 rounded-2xl backdrop-blur-md hover:border-cyan-500/50 transition-colors duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/20 transition-all duration-500"></div>
              <p className="text-lg text-slate-300 leading-relaxed relative z-10">
                M.Sc. AI candidate with hands-on experience building and deploying ML/DL models in NLP and computer vision. Proficient in Python, TensorFlow, and PyTorch, with strong foundations in algorithms and model optimization. Deeply focused on scalable AI and developing sophisticated foundation models.
              </p>
            </div>
          </RevealSection>
        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-24">
          <RevealSection>
            <h2 className="text-3xl font-bold mb-12 text-center">Academic Journey</h2>
            <div className="relative border-l border-cyan-500/30 ml-4 md:ml-0 space-y-12 pl-8 md:pl-12">
              
              {/* Masters */}
              <div className="relative group">
                <div className="absolute -left-[41px] md:-left-[57px] top-1 h-6 w-6 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] group-hover:scale-125 transition-transform duration-300"></div>
                <div className="bg-slate-900/40 border border-white/5 p-6 rounded-xl hover:bg-slate-800/60 transition-colors">
                  <span className="text-cyan-400 font-mono text-sm mb-2 block">Expected May 2026</span>
                  <h3 className="text-2xl font-bold text-white mb-1">Master of Science: Artificial Intelligence</h3>
                  <h4 className="text-lg text-slate-400 mb-4">Goa Business School (Goa University), Goa, India</h4>
                  <div className="bg-cyan-950/30 border border-cyan-500/20 p-4 rounded-lg flex items-start gap-3">
                    <Network className="text-cyan-400 shrink-0 mt-1" size={20} />
                    <div>
                      <strong className="text-slate-200 block mb-1">Dissertation Focus:</strong>
                      <span className="text-slate-400">Small Language, Vision, and Language Model (SL-VLM)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bachelors */}
              <div className="relative group">
                <div className="absolute -left-[41px] md:-left-[57px] top-1 h-6 w-6 rounded-full bg-slate-950 border-2 border-slate-500 group-hover:border-blue-400 group-hover:scale-125 transition-all duration-300"></div>
                <div className="bg-slate-900/40 border border-white/5 p-6 rounded-xl hover:bg-slate-800/60 transition-colors">
                  <span className="text-blue-400 font-mono text-sm mb-2 block">April 2024</span>
                  <h3 className="text-2xl font-bold text-white mb-1">Bachelor of Science: Computer Science</h3>
                  <h4 className="text-lg text-slate-400 mb-4">Dnyanprassarak Mandal's College, Goa, India</h4>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-500"/> Final Grade Point Average (FGPA): <strong className="text-white">7.97/10 (B+)</strong></li>
                    <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-500"/> Semester VI SGPA: <strong className="text-white">8.54 (Grade A)</strong></li>
                    <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-500"/> Achieved <strong className="text-white">A+ grades</strong> in Mobile Application Development & IoT</li>
                    <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-500"/> Awarded <strong className="text-white">Outstanding (O) Grade</strong> for Final Year Project</li>
                  </ul>
                </div>
              </div>

            </div>
          </RevealSection>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <RevealSection>
            <h2 className="text-3xl font-bold mb-12 text-center">Technical Arsenal</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <SkillCard 
                title="ML Frameworks" 
                icon={<Brain />} 
                skills={[
                  { name: 'TensorFlow', info: "Google's end-to-end open source platform for machine learning and neural networks." },
                  { name: 'PyTorch', info: "Open source framework that accelerates the path from research prototyping to production deployment." },
                  { name: 'Keras', info: "High-level neural networks API, designed to enable fast experimentation." },
                  { name: 'scikit-learn', info: "Simple and efficient tools for predictive data analysis and classical ML algorithms." }
                ]} 
                color="cyan"
              />
              <SkillCard 
                title="Programming" 
                icon={<Code />} 
                skills={[
                  { name: 'Python (Primary)', info: "My core language for AI, data manipulation, and building backend services." },
                  { name: 'C++', info: "Used for high-performance computing tasks and algorithmic optimization." },
                  { name: 'Java', info: "Object-oriented language for robust, scalable enterprise applications." },
                  { name: 'C', info: "Foundational programming language for low-level system and hardware interaction." }
                ]} 
                color="blue"
              />
              <SkillCard 
                title="Data Tools" 
                icon={<Database />} 
                skills={[
                  { name: 'Pandas', info: "Powerful library for structured data analysis and manipulation." },
                  { name: 'NumPy', info: "The fundamental package for scientific computing and array operations in Python." },
                  { name: 'Matplotlib', info: "Comprehensive library for creating static, animated, and interactive visualizations." },
                  { name: 'Seaborn', info: "Statistical data visualization library based on matplotlib with a high-level interface." }
                ]} 
                color="purple"
              />
              <SkillCard 
                title="Backend & Deployment" 
                icon={<Server />} 
                skills={[
                  { name: 'FastAPI', info: "Modern, high-performance web framework for building Python APIs." },
                  { name: 'Flask', info: "Lightweight and flexible WSGI web application framework for Python." },
                  { name: 'Web APIs', info: "Designing and building interfaces for robust software system communication." },
                  { name: 'Model Hosting', info: "Deploying and scaling machine learning models for real-time inference in production." }
                ]} 
                color="emerald"
              />
              
            </div>
          </RevealSection>
        </section>

        {/* Certifications & Hobbies (Grid) */}
        <section id="certifications" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Certifications */}
            <RevealSection delay={100}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Medal className="text-yellow-400"/> Certifications</h2>
              <div className="space-y-4">
                <div className="bg-slate-900/50 border border-white/5 p-5 rounded-xl hover:border-yellow-400/30 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-400/10 p-3 rounded-lg group-hover:bg-yellow-400/20 transition-colors">
                      <Shield className="text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">Cybersecurity Certification</h4>
                      <p className="text-sm text-slate-400 mt-1">Training in network security, threat analysis, cyberattacks, IDS/IPS, firewalls, and malware analysis.</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-900/50 border border-white/5 p-5 rounded-xl hover:border-yellow-400/30 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-400/10 p-3 rounded-lg group-hover:bg-yellow-400/20 transition-colors">
                      <Medal className="text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">NCC (National Cadet Corps)</h4>
                      <p className="text-sm text-slate-400 mt-1">ATC Certified; achieved NC-I Rank.</p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Hobbies */}
            <RevealSection delay={300}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Rocket className="text-purple-400"/> Hobbies & Interests</h2>
              <div className="grid grid-cols-2 gap-4">
                <HobbyCard icon={<Brain/>} text="AI Advancements" />
                <HobbyCard icon={<Rocket/>} text="Space & Astronomy" />
                <HobbyCard icon={<Dumbbell/>} text="Strength Training" />
                <HobbyCard icon={<Palette/>} text="Sketching & Painting" />
                <HobbyCard icon={<Map/>} text="Exploring Places" className="col-span-2" />
              </div>
            </RevealSection>

          </div>
        </section>

      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-950 border-t border-white/10 mt-20 pt-16 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <RevealSection>
            <h2 className="text-4xl font-bold mb-6">Let's Build the Future</h2>
            <p className="text-slate-400 mb-10 max-w-xl mx-auto">
              Whether you want to discuss foundation models, have a project in mind, or just want to say hi, my inbox is always open.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-16">
              <ContactLink href="mailto:abhijitraul77@gmail.com" icon={<Mail />} text="abhijitraul77@gmail.com" />
              <ContactLink href="tel:+918010801696" icon={<Phone />} text="+91 8010801696" />
              <ContactLink href="https://www.linkedin.com/in/abhijitraul777/" target="_blank" icon={<Linkedin />} text="LinkedIn Profile" />
            </div>

            <div className="text-slate-600 text-sm flex flex-col items-center gap-2">
              <p>© {new Date().getFullYear()} Abhijit Raul. All rights reserved.</p>
              <p className="flex items-center gap-1">Designed with <Brain size={14} className="text-cyan-500" /> & React</p>
            </div>
          </RevealSection>
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---

const SkillCard = ({ title, icon, skills, color }) => {
  const colorMap = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-500/30 group-hover:border-cyan-400/60 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]',
    blue: 'text-blue-400 bg-blue-400/10 border-blue-500/30 group-hover:border-blue-400/60 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]',
    purple: 'text-purple-400 bg-purple-400/10 border-purple-500/30 group-hover:border-purple-400/60 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]',
    emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-500/30 group-hover:border-emerald-400/60 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]',
  };

  const pillColorMap = {
    cyan: 'bg-cyan-950/50 text-cyan-100 border-cyan-800/50 hover:bg-cyan-900/60',
    blue: 'bg-blue-950/50 text-blue-100 border-blue-800/50 hover:bg-blue-900/60',
    purple: 'bg-purple-950/50 text-purple-100 border-purple-800/50 hover:bg-purple-900/60',
    emerald: 'bg-emerald-950/50 text-emerald-100 border-emerald-800/50 hover:bg-emerald-900/60',
  }

  return (
    <div className={`p-6 rounded-2xl border bg-slate-900/40 backdrop-blur-sm transition-all duration-300 group ${colorMap[color]}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-slate-950/50">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <div key={index} className="relative group/skill">
            <span 
              className={`px-3 py-1.5 text-sm rounded-md border backdrop-blur-md cursor-help block transition-colors duration-300 ${pillColorMap[color]}`}
            >
              {skill.name}
            </span>
            {/* Tooltip Popup */}
            <div className="absolute opacity-0 invisible group-hover/skill:opacity-100 group-hover/skill:visible transition-all duration-300 bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 z-[100] pointer-events-none">
              <div className="p-3 bg-slate-800 border border-slate-600 rounded-lg text-xs text-slate-300 shadow-2xl leading-relaxed relative">
                {skill.info}
                {/* Tooltip Arrow */}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800 border-b border-r border-slate-600 rotate-45"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const HobbyCard = ({ icon, text, className = '' }) => (
  <div className={`bg-slate-900/30 border border-white/5 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-3 hover:bg-slate-800/50 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1 group ${className}`}>
    <div className="text-slate-500 group-hover:text-purple-400 transition-colors">
      {icon}
    </div>
    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{text}</span>
  </div>
);

const ContactLink = ({ href, icon, text, target = "_self" }) => (
  <a 
    href={href} 
    target={target}
    rel={target === "_blank" ? "noopener noreferrer" : ""}
    className="flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:-translate-y-1"
  >
    {icon}
    <span className="font-medium">{text}</span>
  </a>
);
