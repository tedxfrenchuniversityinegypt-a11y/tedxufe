import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Committees from './components/Committees'
import Team from './components/Team'
import Events from './components/Events'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-tedx-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Events />
        <Committees />
        <Team />
      </main>
      <Footer />
    </div>
  )
}
