"use client"

import { useState } from "react"

const certs = [
  { issuer: 'LinkedIn Learning', name: 'Spring Boot Grundkurs', date: 'Mar 2025', emoji: '🍃', color: '#FF4B2B', file: 'Abschlusszertifikat_Spring_Boot_Grundkurs.pdf' },
  { issuer: 'LinkedIn Learning', name: 'React Grundkurs', date: 'Aug 2025', emoji: '⚛️', color: '#00D4FF', file: 'Abschlusszertifikat_React_Grundkurs.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Docker lernen', date: 'Aug 2025', emoji: '🐳', color: '#2496ED', file: 'Abschlusszertifikat_Docker_lernen.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Machine Learning Grundlagen', date: 'Nov 2024', emoji: '🤖', color: '#4ade80', file: 'Abschlusszertifikat_Machine_Learning_Grundlagen.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Angular-Entwickler:in (Path)', date: 'Jan 2024', emoji: '🅰️', color: '#DD0031', file: 'Abschlusszertifikat_AngularEntwicklerin.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Node.js Grundkurs', date: 'Jan 2024', emoji: '🟢', color: '#68A063', file: 'Abschlusszertifikat_Node.js_Grundkurs.pdf' },
  { issuer: 'LinkedIn Learning', name: 'TypeScript Grundkurs', date: 'Jan 2024', emoji: '🔷', color: '#3178C6', file: 'Abschlusszertifikat_TypeScript_Grundkurs.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Bootstrap 5 Grundkurs', date: 'Dec 2023', emoji: '💜', color: '#7952B3', file: 'Abschlusszertifikat_Bootstrap_5_Grundkurs.pdf' },
  { issuer: 'LinkedIn Learning', name: 'Learning Git and GitHub', date: 'Aug 2023', emoji: '🐙', color: '#F05032', file: 'Abschlusszertifikat_Learning_Git_and_GitHub_2021.pdf' },
]

function Certifications() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section id='certifications' className='py-32 relative'>
      <div className='absolute inset-0 pointer-events-none grid-bg opacity-50'/>

      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="fade-up mb-20">
          <div className="text-xs text-[#00D4FF] tracking-[0.2em] uppercase mb-3">
            &lt;01. Zertifizierungen/&gt;
          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl tracking-tight">
            My <span className="gradient-text">credentials</span>
          </h2>
          <div className="w-16 h-0.5 mt-5" style={{background:'linear-gradient(90deg, #00D4FF, #7B2FFF)'}}/>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((cert, i) => (
            <div
              key={cert.name}
              onClick={() => setSelected(cert.file)}
              className="fade-up glass glass-hover relative group p-6 cursor-pointer"
              data-delay={`${i * 60}`}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{boxShadow:`inset 0 0 40px ${cert.color}08`}}/>

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{background:`${cert.color}12`, border:`1px solid ${cert.color}20`}}>
                    {cert.emoji}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full" style={{color:'#4ade80'}}>
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified
                  </div>
                </div>

                <div className="text-[10px] tracking-widest uppercase mb-2 font-mono" style={{color:cert.color}}>
                  {cert.issuer}
                </div>
                <div className="font-display font-bold text-sm text-white leading-snug mb-3">
                  {cert.name}
                </div>
                <div className="text-xs text-[#4A5C7A]">{cert.date}</div>

                {/* View hint */}
                <div className="mt-3 text-[10px] text-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-mono">
                  View certificate →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:'rgba(0,0,0,0.85)', backdropFilter:'blur(8px)'}}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] rounded-2xl overflow-hidden"
            style={{border:'1px solid rgba(0,212,255,0.2)'}}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-3" style={{background:'rgba(10,15,30,0.95)', borderBottom:'1px solid rgba(0,212,255,0.1)'}}>
              <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">
                {selected}
              </span>
              <button
                onClick={() => setSelected(null)}
                className="text-[#4A5C7A] hover:text-white transition-colors text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* PDF iframe */}
            <iframe
              src={`/${selected}`}
              title={`Certificate: ${selected}`}
              className="w-full h-full"
              style={{background:'#fff'}}
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default Certifications