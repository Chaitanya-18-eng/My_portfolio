import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Preloader({ onComplete }) {
  const containerRef = useRef()
  const tapesRef = useRef([])

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Wait a bit before starting exit animation
        gsap.delayedCall(1.2, () => {
          const exitTl = gsap.timeline({
            onComplete: onComplete
          })

          exitTl.to(tapesRef.current, {
            xPercent: (i) => (i % 2 === 0 ? 150 : -150),
            duration: 0.7,
            stagger: 0.08,
            ease: 'power4.in'
          })
          .to(containerRef.current, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out'
          }, '-=0.2')
        })
      }
    })

    // Entrance
    tl.fromTo(tapesRef.current, 
      { xPercent: (i) => (i % 2 === 0 ? -150 : 150) },
      { 
        xPercent: 0, 
        duration: 0.9, 
        stagger: 0.1, 
        ease: 'power4.out' 
      }
    )

    // Continuous Marquee for each tape
    tapesRef.current.forEach((tape, i) => {
      const text = tape.querySelector('.marquee-inner')
      gsap.to(text, {
        xPercent: -50,
        duration: 10 + (i * 2),
        repeat: -1,
        ease: 'none'
      })
    })

  }, { scope: containerRef })

  const tapeStyles = [
    "top-[25%] rotate-[-3deg]",
    "top-[50%] rotate-[2deg]",
    "top-[75%] rotate-[-2deg]",
  ]

  const nameString = "CHAITANYA SAWANT • ".repeat(10)

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[9999] bg-[#141416] flex flex-col justify-center overflow-hidden pointer-events-auto"
      style={{ backgroundColor: '#141416' }}
    >
      {tapeStyles.map((style, i) => (
        <div 
          key={i}
          ref={el => tapesRef.current[i] = el}
          className={`absolute left-[-10%] w-[120%] h-20 md:h-28 bg-neo-yellow border-y-4 border-black flex items-center overflow-hidden shadow-[0_10px_0_rgba(0,0,0,1)] ${style}`}
        >
          <div className="marquee-inner whitespace-nowrap flex">
            <span className="text-3xl md:text-5xl font-black uppercase text-black py-2">
              {nameString}
            </span>
            <span className="text-3xl md:text-5xl font-black uppercase text-black py-2">
              {nameString}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
