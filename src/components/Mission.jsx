import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Mission() {
  const containerRef = useRef(null)

  const words = "Building AI-powered solutions with Immersive Web Experiences.".split(" ")
  useGSAP(() => {
    const wordsElements = gsap.utils.toArray('.word')
    
    gsap.fromTo(wordsElements, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'center center',
          scrub: 1
        }
      }
    )
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="py-32 bg-transparent text-white px-6 md:px-20 border-b-4 border-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-black leading-tight flex flex-wrap gap-x-4 gap-y-2 md:gap-x-8 uppercase tracking-tighter text-white">
          {words.map((word, index) => (
            <span key={index} className="word inline-block" style={{ textShadow: '4px 4px 0px #000000' }}>
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  )
}
