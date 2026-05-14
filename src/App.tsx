/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Code, 
  Layout, 
  Figma, 
  Palette, 
  Monitor, 
  Cpu, 
  Video, 
  Move, 
  Layers, 
  Search, 
  Smartphone, 
  Briefcase, 
  GraduationCap, 
  PenTool, 
  Globe,
  Instagram,
  ArrowUpRight,
  Download
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 glass border-b border-white/10' : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div 
          className="text-xs font-bold tracking-tight"
          whileHover={{ x: 5 }}
        >
          Babin
        </motion.div>
        
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-[10px] tracking-wide font-medium opacity-60 hover:opacity-100 hover:text-white transition-all"
              whileHover={{ y: -2 }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <motion.div className="flex items-center gap-6">
          <motion.a
            href="https://0f9b4261-709e-48b7-8dd6-767586ce4c41.filesusr.com/ugd/0822f8_31532711f41e40459fb7fb49f6a5bbb4.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 px-4 py-2 border border-brand-red/30 rounded-full text-[9px] tracking-wide font-bold hover:bg-brand-red transition-all"
          >
            <Download className="w-3 h-3" />
            Resume
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors group"
          >
            <div className="w-4 h-[1px] bg-white relative after:content-[''] after:absolute after:w-4 after:h-[1px] after:bg-white after:top-1 before:content-[''] before:absolute before:w-4 before:h-[1px] before:bg-white before:bottom-1 group-hover:bg-brand-red after:group-hover:bg-brand-red before:group-hover:bg-brand-red transition-colors"></div>
          </motion.a>
        </motion.div>
      </div>
    </motion.nav>
  );
};

const SectionHeader = ({ title, subtitle, number }: { title: string, subtitle?: string, number: string }) => (
  <div className="mb-16 md:mb-24 relative">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 0.1, x: 0 }}
      className="absolute -top-10 -left-6 md:-left-10 text-7xl sm:text-9xl font-display font-bold text-white select-none whitespace-nowrap"
    >
      {number}
    </motion.span>
    <div className="relative z-10">
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-brand-red tracking-wide text-[10px] font-bold mb-4 ml-1"
      >
        {subtitle}
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tighter"
      >
        {title}
      </motion.h2>
    </div>
  </div>
);

interface SkillCardProps {
  icon: React.ElementType;
  name: string;
  color: string;
}

const SkillCard: React.FC<SkillCardProps> = ({ name }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="glass px-6 py-3 rounded-full flex items-center justify-center border border-white/10 hover:border-brand-red/40 transition-all cursor-default"
  >
    <span className="text-[10px] tracking-wide font-bold opacity-80">{name}</span>
  </motion.div>
);

interface ProjectCardProps {
  project: { title: string; category: string; image: string };
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-3xl aspect-[4/5] md:aspect-video bg-[#111] mb-6">
        <motion.img
          src={project.image}
          alt={project.title}
          style={{ y }}
          className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
          <div>
            <p className="text-brand-red text-[10px] font-bold tracking-wide mb-1">{project.category}</p>
            <h3 className="text-3xl font-display font-bold">{project.title}</h3>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 45 }}
            className="w-12 h-12 glass rounded-full flex items-center justify-center"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroOpacity } = useScroll({
    target: heroRef,
    offset: ["start start", "start end"]
  });
  const heroY = useTransform(heroOpacity, [0, 1], [0, 100]);
  const heroAlpha = useTransform(heroOpacity, [0, 0.8], [1, 0]);

  const projects = [
    { title: "Quantum Fin", category: "Mobile App Design", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200" },
    { title: "Nebula OS", category: "SaaS Dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" },
    { title: "Vortex AI", category: "Product Landing Page", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" },
    { title: "Horizon", category: "Fintech App", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200" },
    { title: "Aura Brand", category: "Brand Identity", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" },
    { title: "Kinetic UI", category: "Motion Graphics", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200" },
  ];

  const skills = [
    { icon: Layout, name: "UI/UX Design", color: "from-blue-500 to-purple-500" },
    { icon: Move, name: "Wireframing", color: "from-red-500 to-orange-500" },
    { icon: Layers, name: "Prototyping", color: "from-green-500 to-emerald-500" },
    { icon: Search, name: "User Research", color: "from-yellow-500 to-orange-500" },
    { icon: Palette, name: "Branding", color: "from-pink-500 to-red-500" },
    { icon: PenTool, name: "Graphic Design", color: "from-indigo-500 to-blue-500" },
    { icon: Video, name: "Motion Graphics", color: "from-purple-500 to-pink-500" },
    { icon: Monitor, name: "Video Editing", color: "from-cyan-500 to-blue-500" },
    { icon: Globe, name: "Responsive Design", color: "from-teal-500 to-green-500" },
    { icon: Cpu, name: "AI Tools", color: "from-red-500 to-purple-500" },
    { icon: Figma, name: "Figma", color: "from-orange-500 to-red-500" },
    { icon: Smartphone, name: "Adobe XD", color: "from-pink-500 to-indigo-500" },
  ];

  return (
    <div ref={containerRef} className="relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-red/15 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-purple/10 blur-[150px] rounded-full animate-pulse delay-1000" />
      </div>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-red z-[60] origin-left"
        style={{ scaleX: smoothProgress }}
      />

      <Navbar />

      {/* Vertical Decorative Rail */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-16 z-20 opacity-30">
        <a href="https://instagram.com" className="vertical-text text-[9px] tracking-wide font-medium hover:text-brand-red transition-colors">Instagram</a>
        <a href="https://behance.net" className="vertical-text text-[9px] tracking-wide font-medium hover:text-brand-red transition-colors">Behance</a>
        <a href="https://linkedin.com" className="vertical-text text-[9px] tracking-wide font-medium text-brand-red hover:text-white transition-colors">LinkedIn</a>
      </div>

      <main className="relative z-10">
        {/* --- Hero Section --- */}
        <section ref={heroRef} className="min-h-screen flex items-center justify-center px-6 md:px-12 pt-20 relative overflow-hidden">
          <motion.div 
            style={{ y: heroY, opacity: heroAlpha }}
            className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-0"
          >
            <div className="md:col-span-12 lg:col-span-9 flex flex-col justify-center">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-brand-red tracking-wide text-[10px] sm:text-xs font-bold mb-4"
              >
                Portfolio & Creative Studio
              </motion.p>
              
              <div className="relative inline-block mb-8">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl sm:text-8xl md:text-9xl lg:text-[110px] font-display font-black leading-[0.85] tracking-tighter mb-4"
                >
                  Babin<br />Prakash
                </motion.h1>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-2xl font-light text-white/70 max-w-xl mb-12 leading-relaxed"
              >
                UI/UX Designer · Graphic Designer · Motion Creative. <br/>
                <span className="text-sm text-white/40 block mt-2">2+ years of crafting high-end digital experiences for web and mobile.</span>
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <motion.a 
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 md:px-10 py-4 md:py-5 bg-brand-red text-white font-display font-bold text-[9px] md:text-[11px] tracking-wide rounded-full flex items-center justify-center gap-3 group transition-all"
                >
                  View Projects
                </motion.a>
                <motion.a 
                  href="https://0f9b4261-709e-48b7-8dd6-767586ce4c41.filesusr.com/ugd/0822f8_31532711f41e40459fb7fb49f6a5bbb4.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 md:px-10 py-4 md:py-5 glass text-white font-display font-bold text-[9px] md:text-[11px] tracking-wide rounded-full flex items-center justify-center gap-3 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </motion.a>
                <motion.a 
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 md:px-10 py-4 md:py-5 glass text-white font-display font-bold text-[9px] md:text-[11px] tracking-wide rounded-full flex items-center justify-center gap-3 transition-all border border-white/10"
                >
                  Let's Talk
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] tracking-wide font-bold">Scroll to explore</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-[1px] h-12 bg-gradient-to-b from-brand-red to-transparent"
            />
          </motion.div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-24 md:py-48 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
            <div className="w-full md:w-1/2 relative group">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] bg-[#111]"
              >
                <img 
                  src="/me.jpg" 
                  alt="Babin Prakash" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000";
                  }}
                />
                <div className="absolute inset-0 bg-brand-red/10 group-hover:bg-transparent transition-colors duration-700" />
              </motion.div>
              <div className="absolute -top-10 -left-10 w-full h-full border border-brand-red/30 rounded-3xl -z-0 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
            </div>

            <div className="w-full md:w-1/2">
              <SectionHeader title="Designing Experiences" subtitle="About Me" number="01" />
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-8 text-xl text-[#A0A0A0] leading-relaxed"
              >
                <p>
                  I am <span className="text-white font-bold">Babin Prakash</span>, a UI/UX & Graphic Designer with over 2 years of experience in crafting high-impact digital experiences. 
                </p>
                <p>
                  My work lives at the intersection of <span className="text-brand-red font-bold">minimalism and futuristic luxury</span>. I believe every pixel should serve a purpose, and every interaction should feel like magic.
                </p>
                <p>
                  Specializing in responsive web design, branding, and motion creatives, I leverage AI-assisted workflows to push the boundaries of what's possible in modern design.
                </p>

                <div className="grid grid-cols-1 pt-8 border-t border-white/10">
                  <div>
                    <h4 className="text-white font-bold text-2xl sm:text-3xl mb-1">2+</h4>
                    <p className="text-[9px] sm:text-xs tracking-wide opacity-50">Years Experience</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="py-24 md:py-48 px-6 bg-[#050505] relative">
          <div className="max-w-7xl mx-auto">
            <SectionHeader title="Technical Arsenal" subtitle="Expertise" number="02" />
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {skills.map((skill) => (
                <SkillCard 
                  key={skill.name} 
                  icon={skill.icon}
                  name={skill.name}
                  color={skill.color}
                />
              ))}
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section className="py-24 md:py-48 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionHeader title="Creative Services" subtitle="What I Do" number="03" />
            
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                { icon: Layout, title: "UI/UX Design", desc: "User-centric interfaces for web and mobile with high-fidelity prototypes." },
                { icon: PenTool, title: "Graphic Design", desc: "Visual storytelling through high-impact social media creatives and branding." },
                { icon: Video, title: "Motion Graphics", desc: "Cinematic animations, video content, and interactive UI motion." },
              ].map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="glass p-6 sm:p-10 rounded-[2.5rem] group"
                  >
                  <div className="w-16 h-16 bg-brand-red/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-red group-hover:text-white transition-all">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">{service.title}</h3>
                  <p className="text-[#A0A0A0] leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="py-24 md:py-48 px-6 bg-[#050505]">
          <div className="max-w-7xl mx-auto">
            <SectionHeader title="Selected Works" subtitle="Portfolio" number="04" />
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mt-24 text-center"
            >
              <button className="px-12 py-6 glass rounded-full font-bold tracking-wide text-xs hover:border-brand-red transition-all group">
                View Full Portfolio <span className="inline-block group-hover:translate-x-2 transition-transform ml-2">→</span>
              </button>
            </motion.div>
          </div>
        </section>

        {/* --- Experience & Education --- */}
        <section id="experience" className="py-24 md:py-48 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <SectionHeader title="Work History" subtitle="Experience" number="05" />
              <div className="space-y-16">
                {[
                  {
                    role: "UI/UX Designer & Graphic Designer",
                    company: "Niche Techies",
                    date: "2025",
                    type: "Current Role",
                    points: [
                      "Designing user-centric web & mobile interfaces",
                      "Creating wireframes and prototypes",
                      "AI workflow integration & collaboration"
                    ]
                  },
                  {
                    role: "Web Designer & Graphic Designer",
                    company: "Rathna Softnet Technology",
                    date: "2024",
                    type: "Previous Position",
                    points: [
                      "Responsive websites & landing pages",
                      "Branding creatives & UI consistency"
                    ]
                  }
                ].map((exp, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-4 gap-4 md:gap-8 group"
                  >
                    <div className="sm:col-span-1">
                      <span className="text-[10px] font-bold text-brand-red tracking-wide block mb-1">{exp.date}</span>
                      <span className="text-[9px] opacity-40 font-medium tracking-wide">{exp.type}</span>
                    </div>
                    <div className="sm:col-span-3 border-l border-white/10 pl-6 md:pl-8 group-hover:border-brand-red transition-colors">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold mb-2">{exp.role}</h3>
                      <p className="text-white/60 font-medium mb-6 text-[10px] tracking-wide">{exp.company}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {exp.points.map((p, i) => (
                          <li key={i} className="text-[10px] sm:text-[11px] text-white/40 tracking-wide flex items-start gap-2">
                             <div className="w-1 h-1 bg-brand-red rounded-full mt-1.5 shrink-0" />
                             {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l border-white/10 lg:pl-12 flex flex-col justify-between">
              <div>
                <h3 className="text-[10px] tracking-wide text-white/40 mb-10 pt-12 lg:pt-0">Academy</h3>
                <div className="space-y-12">
                  {[
                    {
                      degree: "BE in Computer Science",
                      school: "Ponjesly College",
                      date: "Graduated",
                      desc: "Focus on HCI and architectures."
                    }
                  ].map((edu, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="relative border-b border-white/5 pb-8"
                    >
                      <span className="text-[9px] font-bold text-brand-red mb-2 block">{edu.date}</span>
                      <h4 className="text-xl font-display font-bold mb-1">{edu.degree}</h4>
                      <p className="text-[10px] text-white/40 tracking-wide mb-4">{edu.school}</p>
                      <p className="text-xs text-white/40 leading-relaxed italic">{edu.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-white/10">
                <div className="text-[10px] text-white/30 tracking-wide mb-4">Let's collaborate</div>
                <div className="text-lg font-mono tracking-tighter hover:text-brand-red transition-colors cursor-pointer">
                  babinprakash2000@gmail.com
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-24 md:py-48 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-red/5 skew-y-6 translate-y-20 -z-10" />
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-16"
            >
              <h2 className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[10rem] font-display font-black tracking-tighter leading-none mb-10">
                Let's make<br />magic.
              </h2>
              <p className="text-lg md:text-2xl text-[#A0A0A0] max-w-2xl mx-auto">
                Ready to transform your digital presence? Reach out and let's build something unforgettable.
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-12 items-center mb-20">
              <a href="mailto:babinprakash2000@gmail.com" className="group w-full sm:w-auto">
                <div className="glass p-6 md:p-8 rounded-3xl group-hover:bg-brand-red group-hover:text-white transition-all flex flex-col items-center gap-3">
                  <Mail className="shrink-0 w-8 h-8" />
                  <span className="text-[10px] md:text-xs font-bold tracking-wide break-all md:break-normal">babinprakash2000@gmail.com</span>
                </div>
              </a>
              <a href="tel:+918903507954" className="group w-full sm:w-auto">
                <div className="glass p-6 md:p-8 rounded-3xl group-hover:bg-brand-red group-hover:text-white transition-all flex flex-col items-center gap-3">
                  <Smartphone className="shrink-0 w-8 h-8" />
                  <span className="text-[10px] md:text-xs font-bold tracking-wide">+91 8903507954</span>
                </div>
              </a>
            </div>

            <div className="flex justify-center gap-8">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/babin-prakash-014176361" },
                { icon: Globe, href: "https://babinprakash2000.wixstudio.com/my-portfolio" },
                { icon: Instagram, href: "https://instagram.com" },
                { icon: Github, href: "https://github.com" },
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="w-14 h-14 glass rounded-full flex items-center justify-center hover:text-brand-red transition-colors"
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="py-16 px-12 border-t border-white/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <div className="text-[12px] font-bold tracking-tight">
              Babin
            </div>
            
            <nav className="flex gap-10">
              {['Home', 'About', 'Work', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-[9px] tracking-wide font-medium opacity-40 hover:opacity-100 hover:text-brand-red transition-all">
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex gap-10">
              <span className="text-[9px] font-bold tracking-wide opacity-30 cursor-default">Privacy</span>
              <span className="text-[9px] font-bold tracking-wide opacity-30 cursor-default">Terms</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/20 to-transparent" />
        </footer>
      </main>

      {/* Cursor Follower (Optional - but premium) */}
      <Cursor />
    </div>
  );
}

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 bg-brand-red/30 rounded-full pointer-events-none z-[100] blur-sm mixed-blend-difference hidden md:block"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
        scale: isPointer ? 3 : 1
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
    />
  );
};

