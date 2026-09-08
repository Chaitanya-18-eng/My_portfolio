import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Footer() {
  const footerRef = useRef()

  useGSAP(() => {
    const chars = gsap.utils.toArray('.footer-char')
    
    gsap.fromTo(chars,
      { y: 150, opacity: 0, rotationX: -90, scale: 0.5 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 75%',
        }
      }
    )
  }, { scope: footerRef })

  const nameText = "CHAITANYA"

  return (
    <footer ref={footerRef} className="bg-neo-yellow pt-32 pb-10 relative overflow-hidden flex flex-col items-center justify-end min-h-[50vh] border-b-8 border-black">
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
        <div className="neobrutal p-6 border-4 border-black shadow-[6px_6px_0px_#000]">
          <h4 className="text-white font-black tracking-widest uppercase mb-4 border-b-2 border-neo-yellow pb-2 inline-block">Contact</h4>
          <p className="text-white font-bold text-lg mt-4">
            <a href="mailto:chaitanya18sawant@gmail.com" className="hover:text-neo-neon hover:underline decoration-4 transition-colors">
              chaitanya18sawant@gmail.com
            </a>
          </p>
        </div>
        <div className="neobrutal p-6 border-4 border-black shadow-[6px_6px_0px_#000]">
          <h4 className="text-white font-black tracking-widest uppercase mb-4 border-b-2 border-neo-yellow pb-2 inline-block">Socials</h4>
          <ul className="text-white font-bold text-lg space-y-2 mt-4">
            <li><a href="https://www.linkedin.com/in/chaitanya-sawant-2b8b832b8" target="_blank" rel="noreferrer" className="hover:text-neo-neon hover:underline decoration-4 transition-colors">LinkedIn</a></li>
            <li><a href="https://github.com/Chaitanya-18-eng" target="_blank" rel="noreferrer" className="hover:text-neo-neon hover:underline decoration-4 transition-colors">GitHub</a></li>
            <li><a href="mailto:chaitanya18sawant@gmail.com" className="hover:text-neo-neon hover:underline decoration-4 transition-colors">Gmail</a></li>
          </ul>
        </div>
        <div className="neobrutal p-6 border-4 border-black shadow-[6px_6px_0px_#000]">
          <h4 className="text-white font-black tracking-widest uppercase mb-4 border-b-2 border-neo-yellow pb-2 inline-block">Tech Blog</h4>
          <p className="text-white/90 font-bold text-lg hover:text-neo-neon hover:underline decoration-4 transition-colors cursor-pointer mt-4">
            Read latest engineering updates →
          </p>
        </div>
      </div>

      <div className="w-full relative z-0 flex justify-center mt-10 perspective-[1000px] overflow-hidden">
        <h1 
          className="font-black text-white uppercase tracking-tighter flex justify-center"
          style={{ 
            fontSize: 'clamp(5rem, 20vw, 28rem)', 
            lineHeight: '0.8',
            WebkitTextStroke: '4px black',
          }}
        >
          {nameText.split('').map((char, i) => {
            // Fix specific kerning for Y-A pair which tends to gap at large scales
            const isLastA = i === nameText.length - 1 && char === 'A';
            return (
              <span 
                key={i} 
                className={`footer-char inline-block ${isLastA ? '-ml-[0.05em]' : ''}`}
                style={{ textShadow: '8px 8px 0px #000', WebkitTextStroke: '4px black' }}
              >
                {char}
              </span>
            );
          })}
        </h1>
      </div>

      <div className="w-full text-center mt-10 z-10 text-black font-bold text-sm">
        <p>&copy; {new Date().getFullYear()} Chaitanya. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
