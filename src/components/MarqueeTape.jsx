import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function MarqueeTape({ text = "CHAITANYA SAWANT // CREATIVE DEVELOPER // DESIGN ENGINEER // 2026 //", tilt = 0 }) {
  const containerRef = useRef()
  const textRef = useRef()

  useGSAP(() => {
    gsap.to(textRef.current, {
      xPercent: -50,
      duration: 40,
      repeat: -1,
      ease: 'none'
    })
  }, { scope: containerRef })

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-16 md:h-24 bg-neo-yellow border-y-4 border-black flex items-center overflow-hidden z-20 shadow-[0_10px_0_rgba(0,0,0,1)]"
      style={{ transform: `rotate(${tilt}deg) scale(1.1)` }}
    >
      <div ref={textRef} className="whitespace-nowrap flex">
        <span className="text-2xl md:text-5xl font-black uppercase text-black py-2 tracking-widest px-4">
          {text.repeat(5)}
        </span>
        <span className="text-2xl md:text-5xl font-black uppercase text-black py-2 tracking-widest px-4">
          {text.repeat(5)}
        </span>
      </div>
    </div>
  )
}
