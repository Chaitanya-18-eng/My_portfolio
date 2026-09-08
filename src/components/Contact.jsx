import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Contact() {
  const containerRef = useRef()
  const textRef = useRef()
  const boxRef = useRef()

  useGSAP(() => {
    gsap.fromTo(textRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    )

    gsap.fromTo(boxRef.current,
      { scale: 0.8, opacity: 0, rotation: -10 },
      {
        scale: 1,
        opacity: 1,
        rotation: 2,
        duration: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        }
      }
    )
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="py-32 bg-transparent border-b-4 border-black relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        <h2 ref={textRef} className="text-5xl md:text-8xl font-black uppercase tracking-widest text-white text-center mb-16" style={{ WebkitTextStroke: '2px black', textShadow: '6px 6px 0px #000' }}>
          Ready to build?
        </h2>

        <div ref={boxRef} className="bg-neo-neon border-4 border-black shadow-[8px_8px_0px_#000] p-8 md:p-16 flex flex-col items-center text-center transform rotate-2 max-w-4xl w-full">
          <p className="text-2xl md:text-4xl font-black uppercase text-black mb-8 leading-tight">
            Let's create something undeniably bold.
          </p>
          
          <a 
            href="mailto:chaitanya18sawant@gmail.com" 
            className="bg-white border-4 border-black shadow-[4px_4px_0px_#000] px-10 py-5 text-xl md:text-3xl font-black uppercase tracking-widest text-black hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_#000] hover:bg-neo-yellow active:translate-y-1 active:translate-x-1 active:shadow-none transition-all"
          >
            Say Hello
          </a>
        </div>

      </div>
    </section>
  )
}
