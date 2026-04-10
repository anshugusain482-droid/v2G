import { motion } from 'motion/react';
import { Building2, IndianRupee, TrendingUp } from 'lucide-react';

const BUYERS = [
  {
    name: 'Tata Power',
    avgPrice: 7.5,
    status: 'Active',
    statusColor: 'text-green-600',
    coverage: 'Mumbai, Delhi',
    icon: '⚡',
  },
  {
    name: 'BSES',
    avgPrice: 7.2,
    status: 'Active',
    statusColor: 'text-green-600',
    coverage: 'Delhi NCR',
    icon: '🔋',
  },
  {
    name: 'KSEB (Kerala)',
    avgPrice: 6.5,
    status: 'Pilot',
    statusColor: 'text-yellow-600',
    coverage: 'Kerala',
    icon: '💡',
  },
  {
    name: 'BESCOM',
    avgPrice: 6.8,
    status: 'Limited',
    statusColor: 'text-blue-600',
    coverage: 'Bengaluru',
    icon: '⚡',
  },
  {
    name: 'Adani Electricity',
    avgPrice: 7.0,
    status: 'Limited',
    statusColor: 'text-blue-600',
    coverage: 'Mumbai',
    icon: '🔌',
  },
  {
    name: 'CESC',
    avgPrice: 6.9,
    status: 'Limited',
    statusColor: 'text-blue-600',
    coverage: 'Kolkata',
    icon: '💡',
  },
];

export function EnergyBuyers() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-blue-900 mb-4">
            <Building2 className="w-6 h-6" />
            <span className="text-sm uppercase tracking-wider font-medium">Energy Providers</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Who Pays the Best for Your Energy?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Compare rates from major electricity providers across India
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUYERS.map((buyer, index) => (
            <motion.div
              key={buyer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{buyer.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{buyer.name}</h3>
                    <span className={`text-xs ${buyer.statusColor} font-medium`}>{buyer.status}</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg. Price</span>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4 text-green-700" />
                    <span className="text-2xl font-bold text-green-700">{buyer.avgPrice}</span>
                    <span className="text-sm text-gray-600">/unit</span>
                  </div>
                </div>
              </div>

              {/* Coverage */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <TrendingUp className="w-4 h-4" />
                <span>{buyer.coverage}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-3 bg-white border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 hover:border-blue-900 transition-all duration-300 font-medium">
            Compare All Providers
          </button>
        </motion.div>
      </div>
    </section>
  );
}
