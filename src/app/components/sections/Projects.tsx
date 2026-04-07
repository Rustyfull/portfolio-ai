"use client"


import { useState } from "react"
import {motion, AnimatePresence} from 'framer-motion';
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id:'1',
    icon:'💠',
    title:'Enterprise-Grade Task & Resource Management System',
    desc:"A production-ready FastAPI application demonstrating Senior-level software engineering practices with clean architecture, comprehensive testing, and professional deployment setup.",
    tags:['FastAPI','PostGreSQL', 'Python', "Docker", "Docker Compose"],
    category:'Enterprise API',
    color:'#FF4B2B',
    github:'https://github.com/Rustyfull/nexus-task-manager',
   
  },
{
  id: '2',
  icon: '📊',
  title: 'Student Performance Analytics',
  desc: 'End-to-end ML pipeline analyzing how socio-economic factors (gender, education, lunch) impact test scores. Includes rigorous EDA, data preprocessing, and multi-model regression training.',
  tags: ['Python', 'Scikit-Learn', 'Seaborn', 'Pandas', 'Matplotlib'],
  category: 'AI & Data Science',
  color: '#4ade80', 
  github: 'https://github.com/Rustyfull/mlproject', 
 
},
{
  id: '3',
  icon: '🔬',
  title: 'Kidney Disease Classification',
  desc: 'Deep Learning system using CNNs to classify kidney diseases from CT images. Features a full MLOps pipeline with DVC for data versioning and modular configuration management (YAML).',
  tags: ['Python', 'TensorFlow', 'DVC', 'CNN', 'MLOps', 'Flask'],
  category: 'AI & Data Science',
  color: '#7B2FFF', 
  github: 'https://github.com/Rustyfull/kidney-disease-classification',
  
},
  {
  id: '4',
  icon: '💬',
  title: 'SupportAI - SaaS Platform',
  desc: 'A full-stack AI Chatbot platform (SaaS) that allows businesses to upload their knowledge base and embed a support widget via a single script tag. Built for high-concurrency 24/7 support.',
  tags: ['Next.js', 'TypeScript', 'Tailwind', 'OpenAI API'],
  category: 'Fullstack JS',
  color: '#FFE031', 
  github: 'https://github.com/Rustyfull/ai-customer-support',
  demo: 'https://ai-customer-support-eight-wheat.vercel.app/', 
},
  {
    id: 'agents',
    icon: '🤖',
    title: 'AI Agent Framework',
    desc: 'Open-source framework for autonomous agents with persistent memory and tool use. Supports multi-agent collaboration. Web browsing, code execution, API calls.',
    tags: ['LangGraph', 'Claude API', 'Redis', 'WebSockets', 'Next.js'],
    category: 'LLM',
    metric: '1.2k ⭐ GitHub',
    color: '#00D4FF',
    github: '#',
    demo: '#',
  },
  {
    id: 'genart',
    icon: '🎨',
    title: 'Generative Art Platform',
    desc: 'Fine-tuned Stable Diffusion XL with custom LoRA adapters. Train on your own style in 20 minutes. ControlNet for structure guidance. GPU auto-scaling backend.',
    tags: ['Diffusers', 'LoRA', 'QLoRA', 'Gradio', 'Modal'],
    category: 'Vision',
    metric: 'Custom style in 20min',
    color: '#7B2FFF',
    github: '#',
    demo: '#',
  },

]

const categories = [
  'All', 
  'Enterprise API',   
  'Fullstack JS',      
  'AI & Data Science', 
  'Microservices',     
  'Automation'         
]
function Projects() {
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All' ? projects: projects.filter(p => p.category === filter);
  return (
    <section id="projects" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse 80% 40% at 50% 50%, rgba(0,212,255,0.02) 0%, transparent 70%)'}}/>
      <div className="max-w-7xl mx-auto px-8">
          {/* Header*/}
          <div className="fade-up mb-6">
            <div className="text-xs text-[#00D4FF] tracking-[0.2em] uppercase mb-3 font-mono">
              &lt;02. Projekten/&gt;
            </div>
            <h2 className="font-display font-extrabold text-5xl md:text-6xl tracking-tight">
              What I&apos;ve  <span className="gradient-text">built</span>

            </h2>
            <div className="w-16 h-0.5 mt-5"  style={{background:'linear-gradient(90deg, #00D4FF, #7B2FFF)'}}/>

          </div>

          {/* Filter tabs */}
          <div className="fade-up flex gap-2 flex-wrap mb-14" data-delay="100">
            {
              categories.map(cat => (
                <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2 cursor-pointer rounded-lg text-xs tracking-widest uppercase transition-all duration-200 font-mono ${filter === cat ? 'text-black font-semibold':'text-[#4A5C7A] hover:text-white'}`} style={{
                  background: filter === cat ? 'linear-gradient(135deg, #00D4FF, #7B2FFF)':'rgba(255,255,255,0.04)',
                  border:`1px solid ${filter === cat ? 'transparent': 'rgba(0,212,255,0.08)'}`
                }}>

                  {cat}

                </button>
              ))
            }

          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {
                filtered.map((p) => (
                  <motion.div key={p.id} initial={{opacity:0,scale:0.95, y:20}} animate={{opacity:1, scale:1, y:0}} exit={{opacity:0, scale:0.95}} transition={{duration:0.35, delay:1*0.06}} className="glass glass-hover relative group cursor-default">
                    {/* Top gradient line */}
                    <div className="absolute top-0 left-0 right-0 h-px rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background:`linear-gradient(90deg, transparent, ${p.color}, transparent)`}}/>
                      <div className="p-7">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-5">
                          <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{background:`${p.color}12`, border:`1px solid ${p.color}25`}}>
                            {p.icon}
                          </div>
                        </div>

                        <h3 className="font-display font-bold text-lg text-white mb-3">
                          {p.title}
                        </h3>
                        <p className="text-[#4A5C7A] text-xs leading-relaxed mb-5">
                          {p.desc}
                        </p>


                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {
                            p.tags.map(t => (
                              <span key={t} className="text-[10px] px-2 py-0.5 rounded" style={{color:'#a78bfa', background:'rgba(123, 47, 255,0.1)', border:'1px solid rgba(123,47,255,0.15)'}}>
                                {t}

                              </span>
                            ))
                          }

                        </div>


                        {/* Links */}
                        <div className="flex gap-4 pt-4" style={{borderTop:'1px solid rgba(0,212,255,0.06)'}}>
                          <a href={p.github} target="blank" className="text-xs text-[#4A5C7A] hover:text-[#00D4FF] transition-colors duration-200">
                            Github <ArrowRight className="inline-flex" />
                          </a>
                          {
                            p.demo && (
                              <a href={p.demo} target="blank" className="text-xs text-[#4A5C7A] hover:text-[#00D4FF] transition-colors duration-200">
                                Live Demo <ArrowRight className="inline-flex" />
                              </a>
                            )
                          }

                        </div>
                      </div>
                     

                  </motion.div>
                ))
              }

            </AnimatePresence>

          </motion.div>
      </div>

    </section>
  )
}

export default Projects