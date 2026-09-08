import Header from '../components/Header'
import Works from '../components/Works'
import Footer from '../components/Footer'

export default function ProjectsPage() {
  return (
    <div className="bg-background bg-grid min-h-screen text-white font-sans selection:bg-neo-neon selection:text-black relative">
      <Header />
      <div className="relative z-10 w-full h-full">
        <Works />
        <Footer />
      </div>
    </div>
  )
}
