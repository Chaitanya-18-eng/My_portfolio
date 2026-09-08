import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Link } from 'react-router-dom'

export default function Hero() {
  const containerRef = useRef()
  const titleRef = useRef()
  const subRef = useRef()
  const btnRef = useRef()

  useGSAP(() => {
    const tl = gsap.timeline()
    
    tl.fromTo(titleRef.current, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 }
    )
    .fromTo(subRef.current,
      { scale: 0.85, opacity: 0, rotation: 4 },
      { scale: 1, opacity: 1, rotation: -2, duration: 0.6, ease: 'back.out(1.5)' },
      '-=0.4'
    )
    .fromTo(btnRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
      '-=0.2'
    )
  }, { scope: containerRef })

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[90vh] w-full flex flex-col items-center justify-center overflow-hidden bg-transparent border-b-4 border-black pt-36 md:pt-44 pb-20 px-6"
    >
      
      {/* Massive Typography */}
      <div className="relative z-0 w-full flex justify-center mb-10">
        <h1 
          ref={titleRef}
          className="font-black text-white uppercase tracking-tighter text-center select-none"
          style={{ 
            fontSize: 'clamp(4rem, 15vw, 12rem)', 
            lineHeight: '0.85',
            textShadow: '8px 8px 0px #000000'
          }}
        >
          CHAITANYA
        </h1>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Sub-headline Box */}
        <div 
          ref={subRef}
          className="bg-neo-yellow border-4 border-black shadow-[4px_4px_0px_#000] px-6 py-4 mb-12 transform rotate-[-2deg]"
        >
          <p className="text-black font-black uppercase text-xl md:text-3xl tracking-tight max-w-3xl text-center leading-snug">
            Building the digital future with bold aesthetics and technical precision.
          </p>
        </div>
        
        {/* Explore Projects Button */}
        <Link 
          ref={btnRef}
          to="/projects" 
          className="bg-neo-neon border-4 border-black shadow-[6px_6px_0px_#000] px-10 py-5 text-xl md:text-2xl font-black uppercase tracking-widest text-black hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[10px_10px_0px_#000] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center gap-4"
        >
          Explore Projects
          <span className="text-3xl leading-none">→</span>
        </Link>
        
      </div>

    </section>
  )
}
