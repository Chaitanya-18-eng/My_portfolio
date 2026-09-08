import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function CustomCursor() {
  const cursorRef = useRef()
  const followerRef = useRef()

  useGSAP(() => {
    // Hidden on mobile/touch
    if (window.matchMedia("(pointer: coarse)").matches) return

    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
      })
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3
      })
    }

    const handleHover = () => {
      gsap.to(followerRef.current, {
        scale: 2.5,
        backgroundColor: 'transparent',
        borderColor: 'white',
        borderWidth: '1px',
        mixBlendMode: 'difference',
        duration: 0.3
      })
      gsap.to(cursorRef.current, {
        scale: 0.2,
        opacity: 0,
        duration: 0.2
      })
    }

    const handleUnhover = () => {
      gsap.to(followerRef.current, {
        scale: 1,
        backgroundColor: 'white',
        borderColor: 'white',
        borderWidth: '0px',
        mixBlendMode: 'difference',
        duration: 0.3
      })
      gsap.to(cursorRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.2
      })
    }

    const handleMouseDown = () => {
      gsap.to(cursorRef.current, { scale: 0.5, duration: 0.1 })
      gsap.to(followerRef.current, { scale: 0.8, duration: 0.1 })
    }

    const handleMouseUp = () => {
      gsap.to(cursorRef.current, { scale: 1, duration: 0.1 })
      gsap.to(followerRef.current, { scale: 1, duration: 0.1 })
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    const attachListeners = () => {
      const hoverElements = document.querySelectorAll('a, button, .cursor-pointer, .work-item')
      hoverElements.forEach(el => {
        el.addEventListener('mouseenter', handleHover)
        el.addEventListener('mouseleave', handleUnhover)
      })
    }

    attachListeners()

    // Mutation Observer to handle dynamic content/route changes
    const observer = new MutationObserver(attachListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      observer.disconnect()
    }
  })

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-3 h-3 bg-white mix-blend-difference rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border-2 border-white mix-blend-difference rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
      />
    </>
  )
}
