import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const workHistory = [
  {
    id: '01',
    role: 'Data Analyst',
    company: 'Kipson Travel Solutions LLP',
    period: 'Jul 2026 – Present',
    type: 'Current Role',
    typeColor: 'bg-neo-neon text-black',
    location: 'Mumbai, Maharashtra, India',
    description: 'Spearheading business data analytics, performance modeling, and automated KPI reporting to optimize operations and revenue trends in travel solutions.',
    highlights: [
      'Building automated data workflows and analytics dashboards to track operational KPIs.',
      'Performing deep-dive statistical analysis on travel booking trends, vendor shifts, and product mix.',
      'Collaborating with cross-functional stakeholders to translate analytical findings into strategic decisions.'
    ],
    skills: ['Data Analytics', 'Python', 'BI Dashboards', 'Statistical Modeling', 'Business Intelligence']
  },
  {
    id: '02',
    role: 'Cloud Coordinator & Tech Lead',
    company: 'GDGoC_ZCOER (Google Developer Groups on Campus)',
    period: 'Oct 2025 – Present',
    type: 'Leadership',
    typeColor: 'bg-neo-yellow text-black',
    location: 'Pune, Maharashtra, India',
    description: 'Leading cloud architecture initiatives, technical education, and hands-on workshops for 200+ student developers at Zeal College of Engineering & Research.',
    highlights: [
      'Orchestrated technical workshops including "All About Git Basics" and Google Cloud Fundamentals.',
      'Mentored emerging student developers in cloud deployment, modern DevOps pipelines, and AI integration.',
      'Fostered active industry-student developer community engagement through collaborative hackathons.'
    ],
    skills: ['Cloud Computing', 'Community Leadership', 'Git & GitHub', 'DevOps', 'Technical Speaking']
  },
  {
    id: '03',
    role: 'Digital Marketing & Creative Intern',
    company: 'DPB Pharmaceuticals Limited',
    period: 'Internship',
    type: 'Internship',
    typeColor: 'bg-white text-black',
    location: 'Mumbai, Maharashtra, India',
    description: 'Executed high-impact digital campaigns and created modern visual design assets for pharmaceutical marketing and brand expansion.',
    highlights: [
      'Designed conversion-focused digital marketing creatives, infographics, and promotional materials.',
      'Analyzed engagement metrics to fine-tune campaign performance across digital touchpoints.',
      'Ensured consistent brand guidelines and messaging across pharmaceutical product portfolios.'
    ],
    skills: ['Digital Marketing', 'Graphic Design', 'Visual Strategy', 'Campaign Analytics', 'Branding']
  }
]

export default function WorkExperience() {
  const sectionRef = useRef()

  useGSAP(() => {
    const cards = gsap.utils.toArray('.work-card')

    gsap.fromTo(cards,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      }
    )
  }, { scope: sectionRef })

  return (
    <section 
      id="work" 
      ref={sectionRef} 
      className="py-32 bg-transparent text-white px-6 md:px-20 border-b-4 border-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b-4 border-black pb-6 gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-neo-neon block mb-2">
              // Professional Journey & Internships
            </span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
              Work <span className="bg-neo-yellow text-black px-4 py-1 border-4 border-black inline-block -rotate-1">Journey</span>
            </h2>
          </div>
          
          <a
            href="https://www.linkedin.com/in/chaitanya-sawant-2b8b832b8" 
            target="_blank" 
            rel="noreferrer"
            className="w-fit bg-neo-neon border-2 border-black shadow-[3px_3px_0px_#000] px-4 py-2 text-xs md:text-sm font-black uppercase tracking-widest text-black hover:-translate-y-1 hover:-translate-x-1 hover:shadow-neobrutal active:translate-y-0 active:translate-x-0 active:shadow-none transition-all flex items-center gap-2"
          >
            <span>View Full LinkedIn</span>
            <span>↗</span>
          </a>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 gap-8">
          {workHistory.map((item) => (
            <div 
              key={item.id}
              className="work-card bg-neo-charcoal-card border-4 border-black shadow-[8px_8px_0px_#000] p-6 md:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:-translate-x-1.5 hover:shadow-[12px_12px_0px_#000] relative group"
            >
              {/* Card Top Row */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6 border-b-2 border-black/60 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-black font-black text-lg bg-neo-neon border-2 border-black px-3 py-1 shadow-[2px_2px_0px_#000]">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white group-hover:text-neo-yellow transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-lg md:text-xl font-bold text-white/90">
                      {item.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000] ${item.typeColor}`}>
                    {item.type}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider bg-black text-white/90 border border-white/20 px-3 py-1">
                    📅 {item.period}
                  </span>
                </div>
              </div>

              {/* Location & Summary */}
              <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4 flex items-center gap-1.5">
                <span>📍 {item.location}</span>
              </p>
              
              <p className="text-base md:text-lg text-white font-medium leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-2 mb-6 pl-2 border-l-4 border-neo-yellow">
                {item.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="text-sm md:text-base text-white/80 font-normal leading-snug flex items-start gap-2">
                    <span className="text-neo-neon font-black">▸</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-black/40">
                {item.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="text-xs font-bold uppercase tracking-wider bg-neo-charcoal-light text-white px-2.5 py-1 border border-white/20 shadow-[1px_1px_0px_#000]"
                  >
                    #{skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
