import React from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-green-100/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
              NutriMate
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Home
            </a>
            <a href="#planner" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Meal Planner
            </a>
            <a href="#tips" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Health Tips
            </a>
            <a href="#hydration" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Hydration
            </a>
            <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Contact
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-green-100">
            <nav className="flex flex-col space-y-4 pt-4">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Home
              </a>
              <a href="#planner" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Meal Planner
              </a>
              <a href="#tips" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Health Tips
              </a>
              <a href="#hydration" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Hydration
              </a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;