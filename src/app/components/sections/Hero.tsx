"use client"
import { useEffect, useRef } from "react";
import {motion, easeInOut} from 'framer-motion';
import {ArrowRight} from 'lucide-react';

function Hero() {

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if(!canvas){
      return
    }
    const ctx =  canvas?.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let raf:number;

    type Particle = {x:number; y:number; vx:number; vy:number;r:number; alpha:number;}
    let  particles:Particle[] = [];
    let mouse = {x:W/2, y: H/2}


    const init = () => {
      particles = Array.from({length:90}, () => ({
        x: Math.random() *W,
        y: Math.random() *H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5)*0.35,
        r: Math.random() * 1.8 + 4,
        alpha: Math.random()*0.5 +0.2

      }))
    }


    const drawConnection = (a: Particle, b: Particle) => {
      if(!ctx) return;
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const d = Math.hypot(dx,dy);
      if(d < 140){
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);
        ctx.lineTo(b.x,b.y);
        const alpha = (1-d/140)*0.12;
        ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    };

    const drawConnections = () => {
      if(!ctx) return;
      particles.forEach((a,i) => drawConnectionsForParticle(a, i));
    }

    const drawConnectionsForParticle = (a: Particle, i: number) => {
      particles.slice(i+1).forEach(b => {
        drawConnection(a, b);
      })
    }

    const draw = () => {
      if(!ctx) return;
      ctx.clearRect(0,0,W,H);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if(p.x < 0 || p.x > W) p.vx *= -1;
        if(p.y > H || p.y < 0) p.vy *= -1;

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if(dist < 100){
          p.vx += (dx / dist)*0.08;
          p.vy += (dy / dist)* 0.08;
        }
        // Cap speed
        const speed = Math.hypot( p.vx,p.vy);
        if(speed > 1.5){
          p.vx /= speed * 0.8;
          p.vy /= speed * 0.8;
        }

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0, Math.PI*2);
        ctx.fillStyle = `rgba(0,212,255,${p.alpha})`;
        ctx.fill();
      })

      drawConnections();

      raf = requestAnimationFrame(draw);
    }

    const onResize = () => {W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; init();}
    const onMouseMove = (e:MouseEvent) => {mouse = {x:e.clientX, y:e.clientY}}; 

    init();
    draw();

    window.addEventListener('resize', onResize);
    globalThis.addEventListener('mousemove',onMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      globalThis.removeEventListener('mousemove',onMouseMove);
    }

      

  },[])

  const container = {
    hidden:{},
    show: {
      transition:{
        staggerChildren: 0.2
      }
    }
  }


  const item = {
    hidden: {opacity:0, y:30},
    show:{opacity:1, y:0, transition:{duration:0.8, type:"tween" as const, ease:easeInOut}}
  }
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg mt-20">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40" />

      {/* Radial glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-200 h-150 rounded-full" style={{background:'radial-gradient(ellipse, rgba(0,212,255,0.05) 0%, transparent 70%)'}}/>
        <div className="absolute bottom-1/4 left-1/4 w-150 h-125 rounded-full"  style={{background:'radial-gradient(ellipse, rgba(123,47,255,0.05) 0%, transparent 70%)'}}/>
      </div>

      <motion.div className="relative z-10 text-center px-6 max-w-5xl mx-auto" variants={container} initial="hidden" animate="show">
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-widest uppercase mb-10" style={{background:'rgba(0,212,255,0.06)', border:'1px solid rgba(0,212,255,0.15)'}}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span className="text-[#00D4FF]" >Bereits für neue Herausforderungen</span>  

        </motion.div>


        {/* Name */}
        <motion.h1 variants={item} className="font-display font-extrabold gradient-text" style={{fontSize:'clamp(56px, 10vw, 120px)', letterSpacing:'-0.04em', lineHeight:0.95}}> 
          Software & Data
          <br/>
          <span style={{WebkitTextStroke:'1px rgba(0,212,255,0.3)', WebkitTextFillColor:'transparent'}}>
            Architect
          </span>
        </motion.h1>


        {/* Typewriter subtitle*/}
        <motion.div variants={item} className="mt-6 h-8 flex items-center justify-center">
        <p className="font-mono text-[#00D4FF] text-base md:text-lg typewriter">
          Softwareentwickler • Data Analyst • AI Solutions
        </p>
        </motion.div>


        {/* Description */}
        <motion.p variants={item} className="mt-8 text-[#4A5C7A] text-sm md:text-base leading-relaxed max-w-xl mx-auto">
          Ich entwickle skalierbare Softwarelösungen und verwandle komplexe Daten durch 
          moderne KI-Modelle in echten Mehrwert. Die Schnittstelle zwischen Code, Analyse und Intelligenz.
        </motion.p>


        {/* CTAs */}
        <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#projects" className="px-8 py-3.5 rounded-xl font-semibold text-sm text-black tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_40px_rgba(0,212,255,0.4)]" style={{
            background:'linear-gradient(135deg, #00D4FF, #7B2FFF)'
          }}>
            Projekte ansehen <ArrowRight className="inline-flex" /> </a> 
            <a href="#contact" className="px-8 py-3.5 rounded-xl font-semibold text-sm text-[#00D4FF] tracking-wide transition-all duration-300 hover:bg-[rgba(0,212,255,0.06)]" style={{border:'1px solid rgba(0,212,255,0.2)'}}>
                Kontakt aufnehmen
              </a> 

        </motion.div>


        {/* Stats */}
        <motion.div variants={item} className="mt-16 flex flex-wrap items-center justify-center gap-12">
          {
            [
            { val:'2+', label:'Jahre Erfahrung' },
            { val:'15+', label:' Projekte' },
            { val:'100%', label:'Data Driven' },
        
            ].map(stat => (
              <div key={stat.val} className="text-center">
                <div className="font-display font-extrabold text-3xl md:text-4xl gradient-text">
                  {stat.val}
                </div>
                <div className="text-[#4A5C7A] text-xs mt-1 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))
          }  
          
        </motion.div>
      </motion.div>


      {/* Scroll indicator */}
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">  
          <span className="text-[#4A5C7A] text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 relative overflow-hidden" style={{background:'rgba(0,212,255,0.15)'}}>
            <div  className="absolute top-0 w-full bg-[#00D4FF] animate-[scan_1.5s_linear_infinite]" style={{height:'40%'}}/>

          </div>
      </motion.div>
      
    </section>
  )
}

export default Hero