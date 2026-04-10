import { motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { HeroVisual } from './HeroVisual';
import { useAuth } from '../../contexts/AuthContext';

interface HeroSectionProps {
  onCalculateClick: () => void;
}

export function HeroSection({ onCalculateClick }: HeroSectionProps) {
  const { user, userProfile } = useAuth();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 pb-12 bg-gradient-to-b from-blue-50 via-white to-slate-50">
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Text Content */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-8">
              <Zap className="w-4 h-4 text-blue-900" />
              <span className="text-sm text-blue-900 font-medium">Based on early pilots in India</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-gray-900"
          >
            {user && userProfile ? (
              <>
                Turn Your <span className="text-blue-900">{userProfile.brand} {userProfile.carName}</span>
                <br />
                Into an Earning Asset
              </>
            ) : (
              <>
                Turn Your Electric Vehicle
                <br />
                <span className="text-blue-900">
                  Into an Earning Asset
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            {user && userProfile ? (
              <>Based on your {userProfile.brand} {userProfile.carName} in {userProfile.location},
              you could earn significant income through Vehicle-to-Grid (V2G) technology.</>
            ) : (
              <>Vehicle-to-Grid (V2G) allows EVs to send power back to the grid and earn money.</>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              onClick={onCalculateClick}
              className="px-8 py-4 bg-blue-900 text-white rounded-lg text-lg font-semibold hover:bg-blue-800 transition-colors shadow-md hover:shadow-lg"
            >
              Calculate Your Earnings
            </button>
          </motion.div>
        </div>

        {/* Premium Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-blue-900 rounded-full"
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
}
