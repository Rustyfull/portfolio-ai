"use client"

import { useEffect, useRef } from "react"

const skills = [
  { name: 'Enterprise Backend', level: 94 },
  { name: 'Full-Stack Architectures', level: 92 },
  { name: 'Data Analysis & ML Pipelines', level: 88 },
  { name: 'Microservices & API Orchestration', level: 85 },
  { name: 'Cloud Native (Docker / AWS)', level: 82 },
]

const tags = [
  // Java Ecosystem
  'Java 21', 'Spring Boot', 'Spring Security', 'Hibernate', 'Maven',
  
  // Python & AI
  'Python', 'FastAPI', 'Pandas', 'PyTorch', 'LangChain', 'Scikit-Learn',
  
  // JavaScript & Fullstack
  'Node.js', 'TypeScript', 'Next.js', 'React', 'Express','Angular',

  // Database & Infrastructure
  'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS'
]



function About() {
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if(entries[0].isIntersecting){
        barsRef.current?.querySelectorAll('.skill-bar-fill').forEach(el => {
          el.classList.add("filled")
        })
        observer.disconnect();
      }
    }, {threshold:0.4})

    if(barsRef.current) observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, [])
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="fade-up mb-20">
          <div className="text-xs text-[#00D4FF] tracking-[0.2rem] uppercase mb-3 font-mono">
            &lt;01. Über mich/&gt;

          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl tracking-tight">
          Wer ich <span className="gradient-text">bin</span> 
          </h2>
          <div className="w-16 h-0.5 mt-5"  style={{background:'linear-gradient(90deg, #00D4FF, #7B2FFF)'}}/>

        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left: Bio + Skills bars */}
          <div>
            <div className="fade-up space-y-5 text-[#4A5C7A] text-sm leading-[1.9]" data-delay="100">
              <p>
                Als <span className="text-white font-medium">Softwareentwickler & Data Analyst</span> bewege ich mich an der Schnittstelle zwischen klassischem Engineering und moderner Intelligenz. Mein Fokus liegt nicht nur auf dem Schreiben von Code, sondern auf dem Verständnis der Daten dahinter.
              </p>
          <p>
            Ich entwickle robuste Full-Stack-Anwendungen und integriere nahtlos <span className="text-[#00D4FF]"> KI-Modelle</span>, 
            um komplexe Geschäftsprozesse zu automatisieren. Von der Datenbereinigung bis hin zum Deployment von RAG-Systemen (Retrieval-Augmented Generation) begleite ich den gesamten Lifecycle.
          </p>
             <p>
              Mein Ziel ist es, AI nicht nur als Spielerei zu sehen, sondern als Werkzeug, das in <span className="text-white"> produktionsreifen Systemen</span> echten Mehrwert schafft – performant, skalierbar und zuverlässig.
            </p>

            </div>




            {/* Skill bars */}
            <div ref={barsRef} className="fade-up mt-12 space-y-5" data-delay="200">
              {

                skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-[#E2EAF4] tracking-wide">
                        {skill.name}

                      </span>
                      <span className="text-xs text-[#00D4FF] font-mono">
                        {skill.level}

                      </span>

                    </div>
                    <div className="h-1 rounded-full overflow-hidden" style={{background:'rgba(255,255,255,0.06)'}}>

                      <div className="skill-bar-fill" style={{width:`${skill.level}%`, transitionDelay:`${skills.indexOf(skill)*0.15}s`}}/>

                    </div>

                  </div>
                ))

              }

            </div>
          </div>



          {/* Right: Avatar + Tech Tags */}
          <div>
            {/* Avatar card */}
            <div className="fade-up glass p-8 mb-8" data-delay="150">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl animate-float shrink-0" style={{background:'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(123,47,255,0.2)', border:'1px solid rgba(0,212,255,0.2)'}}>
                  💻
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-white">
                 Software & Data Architect

                  </div>
                  <div className="text-[#00D4FF] text-sm mt-1 font-mono">
                     Python • Spring Boot • Fullstack
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse"/>
                    <span className="text-xs text-[#4ade80]">Bereit für neue Projekte</span>
                  </div>

                </div>

              </div>

              {/* Mini stats */}
              <div className="grid grid-cols-3 gap-4 pt-6" style={{borderTop:'1px solid rgba(0,212,255,0.08)'}}>
                {
                  [
                    { n: '3+', l: 'Years' },
                  { n: '20+', l: 'Projects' },
                  { n: '8', l: 'Certs' },
                  ].map(s => (
                    <div key={s.l} className="text-center">
                        <div className="font-display font-extrabold text-2xl gradient-text">{s.n}</div>
                        <div className="text-[#4A5C7A] text-xs mt-0.5">{s.l}</div>
                    </div>
                  ))
                }

              </div>

            </div>



            {/* Tech tags */}
            <div className="fade-up" data-delay="250">
                <div className="text-xs text-[#4A5c7A] tracking-widest uppercase mb-4">
                  Tech Stack

                </div>
                <div className="flex flex-wrap gap-2">
                  {
                    tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg text-[#00D4FF] transition-all duration-200 hover:scale-105 cursor-default" style={{background:'rgba(0,212,255,0.05)', border:'1px solid rgba(0,212,255,0.1)'}}>
                        {tag}

                      </span>
                    ))
                  }
                </div>
            </div>
          </div>


        </div>
      </div>
    </section>
  )
}

export default About