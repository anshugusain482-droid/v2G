import { motion } from 'motion/react';
import { Calculator, ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onCalculateClick: () => void;
}

export function FinalCTA({ onCalculateClick }: FinalCTAProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-8">
            <Calculator className="w-4 h-4 text-blue-900" />
            <span className="text-sm text-blue-900 font-medium">Ready to get started?</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
            Start Exploring V2G Today
          </h2>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Calculate your potential earnings and discover how V2G can transform your electric vehicle into an income-generating asset.
          </p>

          <button
            onClick={onCalculateClick}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-blue-900 text-white rounded-lg text-lg font-semibold hover:bg-blue-800 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <span>Try the Calculator</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16"
        >
          <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-blue-900 mb-2">2+</div>
            <div className="text-sm text-gray-600">Active Cities</div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-green-700 mb-2">₹5K+</div>
            <div className="text-sm text-gray-600">Avg. Monthly Earnings</div>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-blue-700 mb-2">24/7</div>
            <div className="text-sm text-gray-600">Earning Potential</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
