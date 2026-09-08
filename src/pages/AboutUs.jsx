import { useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function AboutUs() {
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

    tl.fromTo('.about-us-title',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
    )

    tl.fromTo('.about-us-content',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )

    tl.fromTo('.about-us-image',
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.4'
    )

    tl.fromTo('.about-skill-pill',
      { scale: 0.9, opacity: 0, y: 15 },
      { scale: 1, opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' },
      '-=0.3'
    )
  }, { scope: containerRef })

  return (
    <div className="bg-background bg-grid min-h-screen text-white font-sans selection:bg-neo-neon selection:text-black">
      <Header />
      
      <main ref={containerRef} className="pt-40 pb-32 px-6 md:px-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            {/* Left Side: Content */}
            <div className="about-us-content order-2 md:order-1">
              <h1 className="about-us-title text-5xl md:text-8xl font-black uppercase tracking-tighter mb-12 leading-none text-white">
                About <span className="bg-neo-yellow text-black px-6 border-4 border-black inline-block -rotate-2">Me</span>
              </h1>
              
              <div className="space-y-8 text-xl md:text-2xl font-bold leading-relaxed">
                <p className="border-l-8 border-neo-yellow pl-8 py-2 text-white">
                  I am a AI Native full stack developer and a AI Engineer passionate about building intelligent systems and Immersive Web experiences.
                </p>
                <p className="text-white/70">
                  I have a strong foundation in modern technologies including cloud computing, AI Agent Frameworks, and AI-ML, and I am always eager to learn and adapt to new challenges.
                </p>
                
                {/* Highlights / Stats */}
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

                {/* Skills Badges Section */}
                <div className="mt-12 pt-6 border-t-2 border-black/60">
                  <span className="text-xs font-black uppercase tracking-widest text-neo-neon block mb-4">
                    // Technical Skills & Arsenal
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="about-skill about-skill-pill bg-neo-charcoal-card text-white px-4 py-2 text-sm font-black uppercase border-2 border-black hover:bg-neo-yellow hover:text-black hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000] active:translate-y-0 active:shadow-none transition-all cursor-pointer shadow-[2px_2px_0px_#000]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Right Side: Prominent Framed Image */}
            <div className="about-us-image order-1 md:order-2 flex justify-center">
              <div className="relative group">
                
                {/* Literal Neobrutalist Frame */}
                <div className="relative w-80 h-[500px] bg-neo-charcoal-card border-[10px] border-black shadow-[20px_20px_0px_#000000] flex items-center justify-center p-8 transition-all duration-500 group-hover:shadow-[8px_8px_0px_#000000] group-hover:translate-x-2 group-hover:translate-y-2">
                  
                  {/* The Yellow Inner Frame */}
                  <div className="absolute inset-5 border-[6px] border-neo-yellow pointer-events-none z-10"></div>
                  
                  {/* Inner Content Area */}
                  <div className="w-full h-full bg-black relative overflow-hidden flex items-center justify-center">
                     <img 
                       src="/profile_enhanced.png" 
                       alt="Chaitanya Sawant" 
                       className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                     />
                     
                     {/* Elegant Top Bar Overlay */}
                     <div className="absolute top-0 left-0 w-full p-4 border-b-2 border-black bg-neo-charcoal text-white flex justify-between items-center z-20">
                        <span className="text-[10px] font-black uppercase tracking-tighter">PROFILE_V1</span>
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-neo-yellow border border-black rounded-full"></div>
                          <div className="w-2 h-2 bg-neo-neon border border-black rounded-full"></div>
                        </div>
                     </div>
                  </div>

                  {/* "Coming out of frame" Graphics */}
                  <div className="absolute -top-4 -right-4 w-24 h-10 bg-neo-neon border-4 border-black rotate-12 z-20 flex items-center justify-center font-black text-xs uppercase tracking-widest">
                    DEVELOPER
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-10 bg-neo-yellow border-4 border-black -rotate-6 z-20 flex items-center justify-center font-black text-[10px] uppercase tracking-widest text-center px-2">
                    SOLUTION BUILDER
                  </div>
                </div>

                {/* Dot Grid background accent */}
                <div className="absolute -top-10 -left-10 w-32 h-32 grid grid-cols-4 gap-3 opacity-10 pointer-events-none -z-10">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-black rounded-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Tech Stack Marquee (The "Tape") */}
        <div className="mt-32 border-t-4 border-b-4 border-black bg-neo-neon overflow-hidden py-6 -mx-20 shadow-[0px_8px_0px_rgba(0,0,0,1)] relative z-20">
          <div className="flex animate-marquee whitespace-nowrap w-fit">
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
      </main>

      <Footer />
    </div>
  )
}
