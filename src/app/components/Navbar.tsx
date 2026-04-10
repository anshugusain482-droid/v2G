import { motion } from 'motion/react';
import { Zap, Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  onCalculateClick: () => void;
}

export function Navbar({ onCalculateClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { user, userProfile, logout } = useAuth();

  const scrollToSection = (id: string) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }, 100);
  };

  const handleCalculateClick = () => {
    navigate('/');
    setTimeout(() => {
      onCalculateClick();
      setIsOpen(false);
    }, 100);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>
            <Zap className="w-6 h-6 text-blue-900" />
            <span className="text-xl font-bold text-gray-900">V2G India Hub</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={handleCalculateClick}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              Calculator
            </button>
            <button
              onClick={() => scrollToSection('availability')}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              Availability
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              About V2G
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                {userProfile && (
                  <button
                    onClick={() => navigate('/profile-setup')}
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-900 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-sm">{userProfile.carName || 'Profile'}</span>
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-2 bg-blue-900 text-white rounded-lg font-medium hover:bg-blue-800 transition-colors"
              >
                Get Started
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 hover:text-gray-900"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-gray-200 bg-white"
        >
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={handleCalculateClick}
              className="block w-full text-left py-2 text-gray-600 hover:text-blue-900 transition-colors"
            >
              Calculator
            </button>
            <button
              onClick={() => scrollToSection('availability')}
              className="block w-full text-left py-2 text-gray-600 hover:text-blue-900 transition-colors"
            >
              Availability
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-gray-600 hover:text-blue-900 transition-colors"
            >
              About V2G
            </button>

            {user ? (
              <>
                {userProfile && (
                  <button
                    onClick={() => {
                      navigate('/profile-setup');
                      setIsOpen(false);
                    }}
                    className="block w-full text-left py-2 text-gray-600 hover:text-blue-900 transition-colors"
                  >
                    Profile
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full mt-2 px-6 py-2 bg-white border border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigate('/login');
                  setIsOpen(false);
                }}
                className="w-full mt-2 px-6 py-2 bg-blue-900 text-white rounded-lg font-medium"
              >
                Get Started
              </button>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
