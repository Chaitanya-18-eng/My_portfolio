import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useGSAP(() => {
    gsap.fromTo(headerRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.1 }
    )
  }, { scope: headerRef })

  // Handle hash scrolling when coming from another page
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      }
    }
  }, [location])

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const handleNavClick = (hash) => {
    setIsOpen(false)
    if (location.pathname === '/') {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(`/${hash}`)
    }
  }

  return (
    <header 
      ref={headerRef}
      className="sticky top-0 left-0 w-full z-50 backdrop-blur-sm border-b-4 border-black text-white transition-all"
      style={{ backgroundColor: 'rgba(20, 20, 22, 0.95)' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => setIsOpen(false)}
          className="bg-neo-yellow border-2 border-black shadow-[2px_2px_0px_#000] px-3 py-1 text-xl md:text-2xl font-black uppercase tracking-widest text-black hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[4px_4px_0px_#000] active:translate-y-0 active:translate-x-0 active:shadow-none transition-all"
        >
          Chaitanya
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-4 items-center">
          <Link 
            to="/" 
            className={`text-sm font-black uppercase tracking-widest border-2 px-3 py-1 transition-all ${
              location.pathname === '/' 
                ? 'bg-neo-neon text-black border-black shadow-[2px_2px_0px_#000]' 
                : 'text-white border-transparent hover:text-black hover:bg-neo-neon hover:border-black hover:shadow-[2px_2px_0px_#000]'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/projects" 
            className={`text-sm font-black uppercase tracking-widest border-2 px-3 py-1 transition-all ${
              location.pathname === '/projects' || location.pathname === '/works'
                ? 'bg-neo-neon text-black border-black shadow-[2px_2px_0px_#000]' 
                : 'text-white border-transparent hover:text-black hover:bg-neo-neon hover:border-black hover:shadow-[2px_2px_0px_#000]'
            }`}
          >
            Projects
          </Link>
          <Link 
            to="/about-us" 
            className={`text-sm font-black uppercase tracking-widest border-2 px-3 py-1 transition-all ${
              location.pathname === '/about-us' 
                ? 'bg-neo-neon text-black border-black shadow-[2px_2px_0px_#000]' 
                : 'text-white border-transparent hover:text-black hover:bg-neo-neon hover:border-black hover:shadow-[2px_2px_0px_#000]'
            }`}
          >
            About
          </Link>
          <button 
            type="button"
            onClick={() => handleNavClick('#work')}
            className="text-sm font-black uppercase tracking-widest text-white border-2 border-transparent px-3 py-1 hover:text-black hover:bg-neo-neon hover:border-black hover:shadow-[2px_2px_0px_#000] transition-all cursor-pointer"
          >
            Work
          </button>
          
          {/* Hire Me Button */}
          <button 
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="ml-4 bg-neo-yellow px-6 py-2 border-2 border-black shadow-[3px_3px_0px_#000] text-sm font-black uppercase tracking-widest text-black hover:bg-neo-neon hover:-translate-y-1 hover:-translate-x-1 hover:shadow-neobrutal transition-all cursor-pointer"
          >
            Hire Me
          </button>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden bg-neo-yellow border-2 border-black shadow-[2px_2px_0px_#000] px-3 py-1.5 text-xs font-black uppercase tracking-widest text-black flex items-center gap-1.5 active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <span>{isOpen ? 'Close' : 'Menu'}</span>
          <span className="text-base leading-none">{isOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile Menu Dropdown / Sticky Drawer */}
      {isOpen && (
        <div 
          ref={menuRef}
          className="md:hidden bg-neo-charcoal border-t-2 border-black px-6 py-6 shadow-[0_12px_0_rgba(0,0,0,1)] flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          <Link 
            to="/" 
            onClick={() => setIsOpen(false)}
            className={`text-base font-black uppercase tracking-widest p-3 border-2 border-black shadow-[3px_3px_0px_#000] transition-all ${
              location.pathname === '/' ? 'bg-neo-neon text-black' : 'bg-neo-charcoal-card text-white hover:bg-neo-yellow hover:text-black'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/projects" 
            onClick={() => setIsOpen(false)}
            className={`text-base font-black uppercase tracking-widest p-3 border-2 border-black shadow-[3px_3px_0px_#000] transition-all ${
              location.pathname === '/projects' || location.pathname === '/works' ? 'bg-neo-neon text-black' : 'bg-neo-charcoal-card text-white hover:bg-neo-yellow hover:text-black'
            }`}
          >
            Projects
          </Link>
          <Link 
            to="/about-us" 
            onClick={() => setIsOpen(false)}
            className={`text-base font-black uppercase tracking-widest p-3 border-2 border-black shadow-[3px_3px_0px_#000] transition-all ${
              location.pathname === '/about-us' ? 'bg-neo-neon text-black' : 'bg-neo-charcoal-card text-white hover:bg-neo-yellow hover:text-black'
            }`}
          >
            About
          </Link>
          <button 
            type="button"
            onClick={() => handleNavClick('#work')}
            className="text-left text-base font-black uppercase tracking-widest p-3 border-2 border-black shadow-[3px_3px_0px_#000] bg-neo-charcoal-card text-white hover:bg-neo-yellow hover:text-black transition-all cursor-pointer"
          >
            Work
          </button>
          
          <button 
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="mt-2 text-center text-base font-black uppercase tracking-widest p-3.5 border-4 border-black shadow-[4px_4px_0px_#000] bg-neo-yellow text-black hover:bg-neo-neon active:shadow-none transition-all cursor-pointer"
          >
            Hire Me →
          </button>
        </div>
      )}
    </header>
  )
}
