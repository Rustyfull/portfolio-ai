import { useEffect, useState } from "react"

const links = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Certifications', href: '#certifications' },
        { name: 'Contact', href: '#contact' },
    ]

function Nav() {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [active, setActive] = useState<string>('home');
    useEffect(() => {
        const onScroll = ()=> {
            setScrolled(window.scrollY > 40);
            const sections = ['home', 'about','projects', 'certifications', 'contact'];
            for(const id of [...sections].reverse()){
                const el = document.getElementById(id);
                if(el && window.scrollY >= el.offsetTop - 120){
                    setActive(id);
                    break;
                }

        }
    
    }

        document.addEventListener('scroll', onScroll);
        return () => document.removeEventListener('scroll', onScroll);
    }, [])
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-[rgba(3,6,15,0.8)] backdrop-blur-2xl border-b border-[rgba(0,212,255,0.08)]':'py-6'}`}>
            <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
                {/* Logo */ }
                <a href="#home" className="font-display font-extrabold text-xl tracking-tight">
                    <span className="text-[#00D4FF]">&lt;</span>
                    <span className="text-white">RustyAI</span>
                    <span className="text-[#7B2FFF]">Dev</span>
                    <span className="text-[#00D4FF]">/&gt;</span>
                </a>

                {/* Links */ }
                <ul className="hidden md:flex items-center gap-8">
                    {links.map(link => (
                        <li key={link.href}>
                            <a href={link.href} className={`text-xs uppercase tracking-widest transition-all duration-200 relative group ${ active === link.href.slice(1) ? 'text-[#00D4FF]': 'text-[#4A5C7A] hover:text-white'} `}>
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 h-px bg-[#00D4FF] transition-all duration-200 ${active === link.href.slice(1) ? 'w-full':'w-0 group-hover:w-full'}`}/>
                            </a>
                        </li>
                    ))}
                </ul>


                {/* CTAs */ }
                <a href="#contact" className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase text-black transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_32px_rgba(0,212,255,0.35)]" style={{background:'linear-gradient(135deg, #00D4FF, #7B2FFF'}}>
                    Hire Me
                </a>

            </div>
    </nav>
  )
}

export default Nav