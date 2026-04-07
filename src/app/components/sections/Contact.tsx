"use client"

import { ArrowRight, Mail, MapPin } from "lucide-react";
import { useState } from "react"
import LinkedinIcon from "../icon/LinkedinIcon";
import GithubIcon from "../icon/GithubIcon";


const socials = [
  { 
    icon: <Mail size={20} />, 
    label: 'Email', 
    val: 'rustyaidev.com', 
    href: `mailto:${process.env.EMAIL_ADRESSE}` 
  },
  { 
    icon: <LinkedinIcon  />, 
    label: 'LinkedIn', 
    val: 'linkedin.com/in/rustyaidev', 
    href: 'https://www.linkedin.com/in/peguy-rusty-kana-donwoung-426045307/?locale=de' 
  },
  { 
    icon: <GithubIcon />, 
    label: 'GitHub', 
    val: 'github.com/Rustyfull', 
    href: 'https://github.com/Rustyfull' 
  },
  { 
    icon: <GithubIcon  />, 
    label: 'GitHub ', 
    val: 'github.com/prkd2002', 
    href: 'https://github.com/prkd2002' 
  },
  { 
    icon: <MapPin size={20} />, 
    label: 'Location', 
    val: 'Gießen, Deutschland · Remote OK', 
    href: '#' 
  },
];


function Contact() {
  const [sent, setSent] = useState<boolean>(false);

  const handleSubmit = (e:React.SubmitEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);

  }
  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(123,47,255,0.04) 0%, transparent 70%)'}}/>
      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="fade-up mb-20">
          <div className="text-xs text-[#00D4FF] tracking-[0.2em] uppercase mb-3 font-mono">
             &lt;04. Kontakt /&gt;

          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl tracking-tight">
            Let&apos;s <span className="gradient-text">collaborate</span>

          </h2>
          <div className="w-16 h-0.5 mt-5" style={{background:'linear-gradient(90deg, #00D4FF, #7B2FFF)'}} />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info side */}
          <div className="fade-up space-y-8" data-delay="100">
            <p className="text-[#4A5C7A] text-sm leading-relaxed">
              Have an AI project in mind? Looking for an ML engineer to join your team?
              Or just want to talk about transformers and agents? I&apos;m all ears.

            </p>

            <div className="space-y-4">
              {
                socials.map(s => (
                  <a href={s.href} key={s.label} className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group" style={{background:'rgba(255,255,255,0.02)', border:'1px solid rgba(0,212,255,0.06)'}} onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(0,212,255,0.2)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,212,255,0.06)')}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0" style={{background:'rgba(0,212,255,0.06)', border:'1px solid rgba(0,212,255,0.1)'}}>
                      {s.icon}


                    </div>
                    <div>
                      <div className="text-[10px] text-[#4A5C7A] uppercase tracking-widest mb-0.5">{s.label}</div>

                      <div className="text-sm text-white group-hover:text-[#00D4FF] transition-colors duration-200">{s.val}</div>
                    </div>
                  </a>
                ))
              }

            </div>


            {/* Availability */}
            <div className="p-5 rounded-xl" style={{background:'rgba(74,222,128,0.04)', border:'1px solid rgba(74,222,128,0.12'}}>
              <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
                  <span className="text-xs text-[#1ade80] font-semibold tracking-wide">Available now</span>
              </div>
              <p className="text-xs text-[#4A5C7A]">
                Open to freelance, consulting & senior AI roles. Response within 24h.
              </p>

            </div>

          </div>


          {/* Form */}
          <div className="fade-up" data-delay="200">
            <form action="" className="glass p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {
                  [
                    {id:'name', label:'Name', ph:'Jean Dupont', type:'text'},
                    {id:'email', label:'Email', ph:'jean@co.com',type:'email'}
                  ].map(f => (
                    <div key={f.id}>
                        <label className="text-[10px] text-[#4A5C7A] uppercase tracking-widest block mb-2">{f.label}</label>
                        <input type={f.type} required placeholder={f.ph} className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[#2A3A5A] outline-none transition-all duration-200 font-mono" style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(0,212,255,0.1)'}} onFocus={e => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}  onBlur={e => (e.target.style.borderColor = 'rgba(0,212,255,0.1)')}/>
                    </div>
                  ))
                }

              </div>
              {
                [
                  {
                    id:'subject', label: 'Subject', ph:'AI project / consulting / role', type:'text'
                  }
                ].map(f => (
                  <div key={f.id}>
                    <label className="text-[10px] text-[#4A5C7A] uppercase tracking-widest block mb-2">{f.label}</label>
                    <input type={f.type} required placeholder={f.ph} className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[#2A3A5A] outline-none transition-all duration-200 font-mono"
                    style={{background:'rgba(255,255,255,0.03)', border:'1px solid rgba(0,212,255,0.1)'}} 
                    onFocus={e => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(0,212,255,0.1')} />
                  </div>
                ))
              }
              <div>
                <label className="text-[10px] text-[#4A5C7A] uppercase tracking-widest block mb-2">Message</label>
                <textarea required rows={5} placeholder="Tell me about your project..." className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[#2A3A5A] outline-none transition-all duration-200 resize-none font-mono"
                style={{background:'rgba(255,255,255,0.03', border:'1px solid rgba(0,212,255,0.1)'}}
                onFocus={e => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(0,212,255,0.1)')}></textarea>
              </div>
              <button type="submit" disabled={sent} onSubmit={handleSubmit} className="w-full py-3.5 rounded-xl font-semibold text-sm text-black
              tracking-wide transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,212,255,0.35)]"
              style={{background:sent ? 'linear-gradient(135deg, #4ade80,#22c55e)': 'linear-gradient(135deg, #00D$FF,#7B2FFF)'}}>
                {sent ? <span>Send Message</span>: <span> Send Message <ArrowRight className="inline-flex"/></span>  }

              </button>
            </form>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact