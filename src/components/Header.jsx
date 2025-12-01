import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl md:text-3xl font-bold text-primary-600">
              
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition ${
                isActive('/') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              
            </Link>

            <Link
              to="/about"
              className={`font-medium transition ${
                isActive('/about') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              
            </Link>

            {location.pathname === '/' && (
              <>
                <button
                  onClick={() => scrollToSection('services')}
                  className="font-medium text-gray-700 hover:text-primary-600 transition"
                >
                  
                </button>

                <button
                  onClick={() => scrollToSection('sample-work')}
                  className="font-medium text-gray-700 hover:text-primary-600 transition"
                >
                  
                </button>
              </>
            )}

            <a
              href="https://forms.gle/registration/elevateofficialph"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-700 hover:text-primary-600 transition"
            >
              
            </a>

            <Link
              to="/contact"
              className={`font-medium transition ${
                isActive('/contact') ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 px-4 rounded ${
                isActive('/') ? 'bg-primary-100 text-primary-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              
            </Link>

            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 px-4 rounded ${
                isActive('/about') ? 'bg-primary-100 text-primary-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              
            </Link>

            {location.pathname === '/' && (
              <>
                <button
                  onClick={() => scrollToSection('services')}
                  className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100"
                >
                  
                </button>

                <button
                  onClick={() => scrollToSection('sample-work')}
                  className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100"
                >
                  
                </button>
              </>
            )}

            <a
              href="https://forms.gle/registration/elevateofficialph"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 px-4 rounded text-gray-700 hover:bg-gray-100"
            >
              
            </a>

            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 px-4 rounded ${
                isActive('/contact') ? 'bg-primary-100 text-primary-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
