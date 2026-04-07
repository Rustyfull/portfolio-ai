import { useEffect, useRef } from "react";

function Cursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const pos = useRef({ x: 0, y: 0 });
    const ring = useRef({x:0,y:0});
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const mouseMove = (e:MouseEvent) => {
            pos.current = { x: e.clientX, y: e.clientY };
            if(dotRef.current){
                dotRef.current.style.left = e.clientX + "px";
                dotRef.current.style.top = e.clientY + "px";
            }
        }

        const animate = () => {
            ring.current.x += (pos.current.x - ring.current.x) * 0.1;
            ring.current.y += (pos.current.y - ring.current.y) * 0.1;
            if(ringRef.current){
                ringRef.current.style.left = ring.current.x + "px";
                ringRef.current.style.top = ring.current.y + "px";
            }
            rafRef.current = requestAnimationFrame(animate);
        }

        const onEnter = () => {ringRef.current?.classList.add('scale-150')};
        const onLeave = () => {ringRef.current?.classList.remove('scale-150')};

        document.addEventListener("mousemove", mouseMove);
        document.querySelectorAll('a, button, [data-hover]').forEach(el => {
            el.addEventListener('mouseenter', onEnter);
            el.addEventListener('mouseleave', onLeave);
        });

        rafRef.current = requestAnimationFrame(animate);
        return () => {
            document.removeEventListener("mousemove", mouseMove);
            if(rafRef.current) cancelAnimationFrame(rafRef.current);
            document.querySelectorAll('a, button, [data-hover]').forEach(el => {
                el.removeEventListener('mouseenter', onEnter);
                el.removeEventListener('mouseleave', onLeave);
            });
        };
    })
  return (
    <>
        {/*Dot */}
        <div ref={dotRef} className="fixed w-2 h-2 rounded-full pointer-events-none z-99999 -translate-x-1/2 -translate-y-1/2" style={{background:'#00D4FF', mixBlendMode:'screen'}} />

        {/* Ring */}
        <div ref={ringRef} className="fixed w-9 h-9 rounded-full pointer-events-none z-99999 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300" style={{background:'1.5px solid rgba(0,212,255,0.5)', border:'2px solid #00D4FF', mixBlendMode:'screen'}} />
    </>
  )
}

export default Cursor