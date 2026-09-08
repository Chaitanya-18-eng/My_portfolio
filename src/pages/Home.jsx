import Header from '../components/Header'
import Hero from '../components/Hero'
import Mission from '../components/Mission'
import AboutMe from '../components/AboutMe'
import WorkExperience from '../components/WorkExperience'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import MarqueeTape from '../components/MarqueeTape'

export default function Home() {
  return (
    <div className="bg-background bg-grid min-h-screen text-white font-sans selection:bg-neo-neon selection:text-black relative">
      <div className="relative z-10 w-full h-full">
        <div>
          <Header />
          <Hero />
          <MarqueeTape tilt={-2} />
          <Mission />
          <AboutMe />
          <WorkExperience />
          <Contact />
          <MarqueeTape tilt={1} text="BUILDING THE FUTURE // CHAITANYA SAWANT // CRAFTING WORLDS // " />
          <Footer />
        </div>
      </div>
    </div>
  )
}
