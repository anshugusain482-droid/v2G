import { motion } from 'motion/react';
import { Zap, ArrowLeftRight, TrendingUp, Battery } from 'lucide-react';

const FEATURES = [
  {
    icon: <ArrowLeftRight className="w-8 h-8" />,
    title: 'Bidirectional Energy Flow',
    description: 'Your EV can both charge from and discharge energy back to the grid',
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: 'Balance Grid Demand',
    description: 'Help stabilize electricity supply during peak hours when demand is high',
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: 'Earn While Parked',
    description: 'Turn idle battery capacity into a passive income stream',
  },
];

export function WhatIsV2G() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-blue-900 mb-4">
            <Zap className="w-6 h-6" />
            <span className="text-sm uppercase tracking-wider font-medium">Learn More</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            What is Vehicle-to-Grid (V2G)?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Explanation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Vehicle-to-Grid (V2G) is a revolutionary technology that transforms your electric vehicle
                into a mobile power bank. Instead of just consuming electricity, your EV can send stored
                energy back to the power grid when needed.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                This creates a win-win situation: you earn money from your idle vehicle, and the grid
                gets help managing electricity demand during peak hours.
              </p>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>How it works:</strong> When connected to a V2G-enabled charging station,
                  your EV's battery sends power to the grid during high-demand periods, earning you
                  compensation based on the amount of energy supplied.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {FEATURES.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-6 bg-white border border-gray-200 rounded-xl hover:border-blue-900 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex-shrink-0 text-blue-900">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center">
                  <Battery className="w-10 h-10 text-blue-900" />
                </div>
                <p className="font-semibold text-gray-900">Your EV</p>
                <p className="text-sm text-gray-600">Stores Energy</p>
              </div>

              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-8 h-8 text-green-600" />
                <div className="text-center">
                  <p className="text-sm text-green-700 font-semibold">Bidirectional</p>
                  <p className="text-xs text-gray-600">Energy Flow</p>
                </div>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-white border-2 border-green-200 rounded-full flex items-center justify-center">
                  <Zap className="w-10 h-10 text-green-600" />
                </div>
                <p className="font-semibold text-gray-900">Power Grid</p>
                <p className="text-sm text-gray-600">Needs Energy</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
