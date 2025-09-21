import './App.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import CarShowcase from './components/CarShowcase/CarShowcase'
import Features from './components/Features/Features'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <CarShowcase />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App