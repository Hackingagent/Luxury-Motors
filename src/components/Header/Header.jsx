import { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when a link is clicked
  const handleNavClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="logo">
          <h2>Luxury<span>Motors</span></h2>
        </div>
        
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <div className="mobile-menu-header">
            <div className="logo">
              <h2><span>Motors</span></h2>
            </div>
            <button 
              className="close-menu"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              &times;
            </button>
          </div>
          
          <a href="#home" onClick={handleNavClick}>Home</a>
          <a href="#showcase" onClick={handleNavClick}>Showcase</a>
          <a href="#features" onClick={handleNavClick}>Features</a>
          <a href="#testimonials" onClick={handleNavClick}>Testimonials</a>
          <a href="#contact" onClick={handleNavClick}>Contact</a>
        </nav>
        
        <button 
          className={`menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header