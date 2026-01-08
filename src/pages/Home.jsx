import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import DemoSection from '../components/DemoSection'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <DemoSection />
      <Pricing />
      <Footer />
    </div>
  )
}

export default Home
