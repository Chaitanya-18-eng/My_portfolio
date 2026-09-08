import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function AboutMe() {
  const containerRef = useRef(null)
  const skills = [
    "Python",
    "React",
    "Next.js",
    "Generative AI",
    "AI Agents",
    "FastAPI",
    "Flask",
    "Flutter",
    "Azure",
    "Tailwind CSS",
    "Firebase",
    "n8n Automation",
    "Git & GitHub",
    "System Design",
    "UI/UX Design"
  ]

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'center center',
        toggleActions: 'play none none reverse'
      }
    })

    // Image slides in smoothly
    tl.fromTo('.about-image-wrapper', 
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power4.out' }
    )
    
    // Title slides up
    tl.fromTo('.about-title',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )

    // Description fades in
    tl.fromTo('.about-desc',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )

    // Skills stagger in with a subtle scale
    tl.fromTo('.about-skill',
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
      '-=0.3'
    )

  }, { scope: containerRef })

  return (
    <section id="about" ref={containerRef} className="py-32 bg-transparent text-white px-6 md:px-20 border-b-4 border-black overflow-hidden relative">
      
      {/* Background Floating Graphics */}
      <div className="absolute top-20 right-[10%] w-32 h-32 border-4 border-black rotate-12 opacity-5 pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-40 left-[5%] w-20 h-20 bg-neo-yellow border-4 border-black -rotate-12 opacity-5 pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 left-[40%] text-9xl font-black text-white opacity-[0.04] select-none pointer-events-none">CODE</div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center relative z-10">
        
        {/* Left Side: Prominent Yellow Frame */}
        <div className="w-full md:w-5/12 flex justify-center relative">
          
          {/* Floating Labels around the image */}
          <div className="absolute -top-10 -right-10 bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest z-30 animate-bounce">AESTHETICS</div>
          <div className="absolute -bottom-10 -left-10 bg-neo-neon text-black border-2 border-black px-3 py-1 text-[10px] font-black uppercase tracking-widest z-30 animate-bounce">ENGINEERING</div>

          <div className="about-image-wrapper relative group">
            
            {/* Literal Neobrutalist Frame */}
            <div className="relative w-80 h-[400px] bg-neo-charcoal-card border-[10px] border-black shadow-[15px_15px_0px_#000000] flex items-center justify-center p-6 transition-all duration-500 group-hover:shadow-[5px_5px_0px_#000000] group-hover:translate-x-2 group-hover:translate-y-2">
              
              {/* The Yellow Border/Inner Frame */}
              <div className="absolute inset-4 border-[8px] border-neo-yellow pointer-events-none z-10"></div>
              
              {/* Image Container with inner Matting */}
              <div className="w-full h-full bg-black relative overflow-hidden">
                 <img 
                   src="/profile_enhanced.png" 
                   alt="Chaitanya Sawant" 
                   className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                 />
              </div>

              {/* Decorative Graphics: Tags */}
              <div className="absolute -top-6 -left-6 w-24 h-10 bg-neo-neon text-black border-4 border-black -rotate-6 group-hover:rotate-0 transition-transform z-20 flex items-center justify-center font-black text-xs uppercase tracking-widest">
                DEVELOPER
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-10 bg-neo-yellow text-black border-4 border-black rotate-6 group-hover:rotate-0 transition-transform z-20 flex items-center justify-center font-black text-[10px] uppercase tracking-widest text-center px-2">
                SOLUTION BUILDER
              </div>
            </div>

            {/* Tiny Graphics: Dot Grid background accent */}
            <div className="absolute -bottom-10 -left-10 w-24 h-24 grid grid-cols-4 gap-2 opacity-20 pointer-events-none -z-10">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-white rounded-full"></div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Adopted AboutUs Design Pattern */}
        <div className="w-full md:w-7/12">
          <h2 className="about-title text-5xl md:text-8xl font-black uppercase tracking-tighter mb-12 leading-none text-white">
            About <span className="bg-neo-yellow text-black px-6 border-4 border-black inline-block -rotate-2">Me</span>
          </h2>
          
          <div className="about-desc space-y-8">
            <p className="text-xl md:text-2xl font-bold leading-relaxed border-l-8 border-neo-yellow pl-8 py-2 text-white">
              I am a AI Native full stack developer and a AI Engineer passionate about building intelligent systems and Immersive Web experiences.
            </p>
            <p className="text-lg md:text-xl font-medium leading-relaxed text-white/70">
              I have a strong foundation in modern technologies including cloud computing, AI Agent Frameworks, and AI-ML, and I am always eager to learn and adapt to new challenges.
            </p>

            {/* Personalized Stats/Highlight Boxes with Alternating Hover Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="p-6 border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-neo-yellow hover:text-black transition-all bg-neo-charcoal-card text-white">
                <h3 className="text-2xl font-black mb-1 uppercase tracking-tighter">2x Hackathon</h3>
                <p className="text-xs uppercase tracking-widest opacity-70">Winner & Finalist</p>
              </div>
              <div className="p-6 border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-neo-neon hover:text-black transition-all bg-neo-charcoal-card text-white">
                <h3 className="text-2xl font-black mb-1 uppercase tracking-tighter">Cloud Co-ord</h3>
                <p className="text-xs uppercase tracking-widest opacity-70">at GDGoC-ZCOER</p>
              </div>
              <div className="p-6 border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-neo-yellow hover:text-black transition-all bg-neo-charcoal-card text-white">
                <h3 className="text-2xl font-black mb-1 uppercase tracking-tighter">Immersive</h3>
                <p className="text-xs uppercase tracking-widest opacity-70">Digital Experience</p>
              </div>
              <div className="p-6 border-4 border-black shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-neo-neon hover:text-black transition-all bg-neo-charcoal-card text-white">
                <h3 className="text-2xl font-black mb-1 uppercase tracking-tighter">Performant</h3>
                <p className="text-xs uppercase tracking-widest opacity-70">Web Solutions</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 mt-12">
            {skills.map((skill, i) => (
              <span 
                key={i} 
                className="about-skill bg-neo-charcoal-card text-white px-4 py-2 text-sm font-black uppercase border-2 border-black hover:bg-neo-yellow hover:text-black hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000] active:translate-y-0 active:shadow-none transition-all cursor-pointer shadow-[2px_2px_0px_#000]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Tech Stack Marquee (The "Tape") */}
      <div className="mt-32 border-t-4 border-b-4 border-black bg-neo-neon overflow-hidden py-6 -mx-20 shadow-[0px_8px_0px_rgba(0,0,0,1)] relative z-20">
        <div className="flex animate-marquee whitespace-nowrap w-fit">
          {/* Two identical sets for a seamless infinite loop */}
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {skills.concat(["AI AGENTS", "CLOUD ARCHITECTURE", "SCALABLE SYSTEMS"]).map((skill, index) => (
                <div key={index} className="flex items-center">
                   <span className="text-4xl font-black uppercase mx-8 text-black hover:text-white transition-colors cursor-default select-none">
                     {skill}
                   </span>
                   <span className="text-4xl opacity-30">★</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
