import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const projects = [
  { 
    id: 1, 
    date: '2026 06.18', 
    title: 'NextChapter', 
    subtitle: 'Personalized Hybrid Book Recommendation Engine',
    description: 'Takes user preferences like mood and genre to suggest curated books from a dataset of 100,000+ GoodReads entries using TF-IDF Content-Based Filtering.',
    details: 'Leverages Content-Based Filtering using Scikit-Learn\'s TfidfVectorizer and linear kernel similarities to calculate book relevance scores. The Flask-based API responds to query preferences dynamically, loading recommendations to a beautifully animated React frontend with Framer Motion.',
    tags: ['#NLP', '#Flask', '#React', '#ScikitLearn', '#FramerMotion'],
    bgClass: 'bg-neo-charcoal-card text-white', 
    hoverClass: 'hover:bg-neo-charcoal-light',
    link: 'https://github.com/Chaitanya-18-eng/NextChapter-A-Book-Recommendation-System'
  },
  { 
    id: 2, 
    date: '2026 06.18', 
    title: 'Luma', 
    subtitle: 'Inclusive Learning & Accessibility Platform',
    description: 'An AI-powered education and accessibility platform designed for neurodiverse individuals (autistic, dyslexic, ADHD) to break learning and communication barriers. Built as a project for the Innoverse 2.0 Hackathon.',
    details: 'Integrates Google Generative AI for metaphor translation, simplification of complex text, and custom tone adjustments. Features Google Text-to-Speech (gTTS) for auditory accessibility and a simplified React interface that minimises cognitive load. Handcrafted as a hackathon entry to empower rather than standardize.',
    tags: ['#GoogleGenAI', '#Flask', '#React', '#gTTS', '#Accessibility', '#Hackathon'],
    bgClass: 'bg-neo-yellow text-black', 
    hoverClass: 'hover:bg-neo-neon',
    link: 'https://github.com/parthshinde2323/luma',
    isHackathon: true
  }
]

export default function Works() {
  const sectionRef = useRef()
  const modalRef = useRef()
  const modalOverlayRef = useRef()
  const [selectedProject, setSelectedProject] = useState(null)

  useGSAP(() => {
    const items = gsap.utils.toArray('.work-item')
    
    gsap.fromTo(items,
      { opacity: 0, scale: 0.9, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    )
  }, { scope: sectionRef })

  useGSAP(() => {
    if (selectedProject) {
      // Disable body scrolling when modal is active
      document.body.style.overflow = 'hidden'

      // Animate overlay fade in
      gsap.fromTo(modalOverlayRef.current,
        { opacity: 0 },
        { opacity: 0.6, duration: 0.3, ease: 'power2.out' }
      )
      // Animate modal panel slide and scale up
      gsap.fromTo(modalRef.current,
        { y: 50, scale: 0.9, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.3)' }
      )
    } else {
      document.body.style.overflow = 'unset'
    }
  }, { dependencies: [selectedProject], scope: sectionRef })

  const handleClose = () => {
    gsap.to(modalRef.current, {
      y: 50,
      scale: 0.95,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        gsap.to(modalOverlayRef.current, {
          opacity: 0,
          duration: 0.1,
          onComplete: () => {
            setSelectedProject(null)
          }
        })
      }
    })
  }

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-transparent min-h-screen relative border-b-4 border-black" 
      id="projects"
    >
      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex justify-between items-end mb-12 border-b-4 border-black pb-4">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Selected <span className="bg-neo-yellow text-black px-4 py-1 border-2 border-black inline-block -rotate-1">Projects</span>
          </h2>
          <span className="text-sm font-black uppercase tracking-widest bg-black text-white px-3 py-1 rounded-none border border-white/20 shadow-[2px_2px_0px_#000]">
            2 active projects
          </span>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full relative z-10">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`work-item group neobrutal p-8 md:p-10 flex flex-col justify-between cursor-pointer transition-all duration-150 hover:-translate-y-3 hover:-translate-x-3 hover:shadow-[12px_12px_0px_rgba(0,0,0,1)] active:translate-y-0 active:translate-x-0 active:shadow-none border-4 border-black ${project.bgClass} ${project.hoverClass}`}
              style={{ minHeight: '380px' }}
            >
              <div className="flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs md:text-sm font-black tracking-widest text-black border-2 border-black px-2.5 py-1 bg-white shadow-[2px_2px_0px_#000]">
                    {project.date}
                  </span>
                  {project.isHackathon && (
                    <span className="text-[10px] md:text-xs font-black uppercase tracking-widest bg-neo-neon text-black border-2 border-black px-2 py-1 rotate-3 group-hover:rotate-0 transition-transform">
                      🏆 Hackathon
                    </span>
                  )}
                </div>
                
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none mb-2" style={{ WebkitTextStroke: '1.5px black' }}>
                  {project.title}
                </h3>
                <p className="text-xs md:text-sm font-black opacity-80 uppercase tracking-wide mb-4">
                  {project.subtitle}
                </p>
                <p className="text-sm md:text-base font-semibold leading-relaxed opacity-90 mb-6">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-[10px] uppercase font-black tracking-widest px-2 py-1 bg-white border-2 border-black text-black shadow-[2px_2px_0px_#000]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-2 font-black uppercase text-xs tracking-wider border-2 border-black bg-white text-black px-4 py-2 w-fit shadow-[3px_3px_0px_#000] group-hover:bg-neo-neon group-hover:shadow-[5px_5px_0px_#000] group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 active:translate-y-0 active:translate-x-0 active:shadow-none transition-all">
                  View Case Study <span className="text-sm font-bold">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Neobrutalist Project Details Modal / Mini-Window */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <div 
            ref={modalOverlayRef}
            onClick={handleClose}
            className="absolute inset-0 bg-black opacity-60 backdrop-blur-sm cursor-pointer"
          />
          
          {/* Modal Box */}
          <div 
            ref={modalRef}
            className="bg-neo-charcoal border-[6px] border-black shadow-[16px_16px_0px_rgba(0,0,0,1)] p-8 md:p-10 max-w-3xl w-full relative z-10 flex flex-col max-h-[85vh] overflow-y-auto text-white"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 bg-neo-yellow text-black border-4 border-black p-2 hover:bg-neo-neon hover:rotate-6 transition-all duration-150 cursor-pointer shadow-[3px_3px_0px_#000] active:translate-y-0 active:translate-x-0 active:shadow-none"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Header Content */}
            <div className="mb-6 pr-10">
              <span className="text-xs font-black uppercase tracking-widest bg-neo-yellow text-black border-2 border-black px-2.5 py-1 inline-block mb-3">
                {selectedProject.date}
              </span>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-1">
                {selectedProject.title}
              </h3>
              <p className="text-sm md:text-base font-black text-white/80 uppercase tracking-wide">
                {selectedProject.subtitle}
              </p>
            </div>

            {/* Content Body */}
            <div className="space-y-6 text-white">
              {/* Badges/Context Info */}
              <div className="flex flex-wrap gap-3">
                {selectedProject.isHackathon && (
                  <span className="bg-neo-neon border-2 border-black text-black px-3 py-1 text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
                    🏆 Innoverse 2.0 Hackathon Project
                  </span>
                )}
                <span className="bg-neo-charcoal-card border-2 border-black text-white px-3 py-1 text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
                  🔥 Active Build
                </span>
              </div>

              {/* Main Technical Narrative */}
              <div className="border-l-8 border-neo-yellow pl-4 py-2">
                <p className="text-base md:text-lg font-bold leading-relaxed text-white/95">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-black tracking-widest text-white/60 mb-2">Technical Overview</h4>
                <p className="text-sm md:text-base font-semibold leading-relaxed text-white/80">
                  {selectedProject.details}
                </p>
              </div>

              {/* File Path / Repo Section */}
              <div className="bg-neo-charcoal-card border-2 border-black p-4 font-mono text-xs md:text-sm text-white shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-black text-white text-[8px] font-black uppercase px-2 py-0.5 tracking-wider border-b border-l border-white/20">
                  SOURCE INFO
                </div>
                {selectedProject.link && (
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider mb-1 text-white/80">GitHub Repository:</p>
                    <a 
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all select-all block bg-neo-charcoal border border-black p-2 font-semibold text-neo-neon hover:text-white transition-colors underline"
                    >
                      {selectedProject.link}
                    </a>
                  </div>
                )}
              </div>

              {/* Tech Stack Badges */}
              <div>
                <h4 className="text-xs uppercase font-black tracking-widest text-white/60 mb-2">Technologies Implemented</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-xs uppercase font-black px-3 py-1.5 bg-neo-charcoal-light border-2 border-black text-white shadow-[2px_2px_0px_#000] hover:bg-neo-neon hover:text-black transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-white/20 flex flex-wrap gap-4 items-center">
              {selectedProject.link ? (
                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-neo-yellow text-black border-2 border-black px-6 py-3 font-black uppercase text-xs tracking-widest hover:bg-neo-neon hover:shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Visit Repository 
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              ) : (
                <div className="bg-neo-charcoal-card text-white border-2 border-black px-6 py-3 font-black uppercase text-xs tracking-widest cursor-default flex items-center gap-2">
                  📂 Local Resource
                </div>
              )}
              
              <button 
                onClick={handleClose}
                className="bg-neo-charcoal-card text-white border-2 border-black px-6 py-3 font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-all cursor-pointer"
              >
                Close Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

