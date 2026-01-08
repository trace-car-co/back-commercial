import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../lib/utils'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const handleDemoClick = () => {
    navigate('/demo')
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            >
              Back Contable
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-dark hover:text-primary transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('caracteristicas')}
              className="text-dark hover:text-primary transition-colors"
            >
              Características
            </button>
            <button
              onClick={() => scrollToSection('precios')}
              className="text-dark hover:text-primary transition-colors"
            >
              Precios
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDemoClick}
              className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-secondary transition-colors"
            >
              Probar Demo
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-dark"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0 }}
        className="md:hidden overflow-hidden bg-white border-t border-gray-200"
      >
        <div className="px-4 py-4 space-y-4">
          <button
            onClick={() => scrollToSection('inicio')}
            className="block w-full text-left text-dark hover:text-primary transition-colors"
          >
            Inicio
          </button>
          <button
            onClick={() => scrollToSection('caracteristicas')}
            className="block w-full text-left text-dark hover:text-primary transition-colors"
          >
            Características
          </button>
          <button
            onClick={() => scrollToSection('precios')}
            className="block w-full text-left text-dark hover:text-primary transition-colors"
          >
            Precios
          </button>
          <button
            onClick={handleDemoClick}
            className="block w-full px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-secondary transition-colors text-center"
          >
            Probar Demo
          </button>
        </div>
      </motion.div>
    </nav>
  )
}

export default Navbar
