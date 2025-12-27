import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg overflow-hidden">
              <img 
                src="/images/logo.jpg" 
                alt="Logo PowerFist Electricité" 
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-gray-800">
              PowerFist Electricité
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('accueil')}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('realisations')}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Réalisations
            </button>
            <button
              onClick={() => scrollToSection('temoignages')}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Témoignages
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:shadow-lg transition"
            >
              Contact
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button
              onClick={() => scrollToSection('accueil')}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('realisations')}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition"
            >
              Réalisations
            </button>
            <button
              onClick={() => scrollToSection('temoignages')}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition"
            >
              Témoignages
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:shadow-lg transition"
            >
              Contact
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
