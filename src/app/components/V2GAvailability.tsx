import { motion } from 'motion/react';
import { MapPin, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const CITY_STATUS = [
  { 
    city: 'Kerala', 
    status: 'active', 
    label: 'Pilot Active',
    description: 'Active V2G programs with multiple charging stations'
  },
  { 
    city: 'Delhi', 
    status: 'trials', 
    label: 'Trials Ongoing',
    description: 'Testing phase with select vehicle models'
  },
  { 
    city: 'Bengaluru', 
    status: 'coming-soon', 
    label: 'Coming Soon',
    description: 'Infrastructure development in progress'
  },
  { 
    city: 'Mumbai', 
    status: 'coming-soon', 
    label: 'Coming Soon',
    description: 'Planned rollout in 2026'
  },
  { 
    city: 'Hyderabad', 
    status: 'coming-soon', 
    label: 'Coming Soon',
    description: 'Early discussions with state utilities'
  },
  { 
    city: 'Pune', 
    status: 'coming-soon', 
    label: 'Coming Soon',
    description: 'Infrastructure assessment ongoing'
  },
];

function getStatusIcon(status: string) {
  switch (status) {
    case 'active':
      return <CheckCircle className="w-6 h-6 text-green-600" />;
    case 'trials':
      return <Clock className="w-6 h-6 text-yellow-600" />;
    default:
      return <AlertCircle className="w-6 h-6 text-gray-400" />;
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'active':
      return 'border-green-200';
    case 'trials':
      return 'border-yellow-200';
    default:
      return 'border-gray-200';
  }
}

export function V2GAvailability() {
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
            <MapPin className="w-6 h-6" />
            <span className="text-sm uppercase tracking-wider font-medium">City Coverage</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Is V2G Available in Your City?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Check the current status of V2G implementation across major Indian cities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CITY_STATUS.map((item, index) => (
            <motion.div
              key={item.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-xl border ${getStatusColor(item.status)} bg-white hover:shadow-md transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1 text-gray-900">{item.city}</h3>
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                {getStatusIcon(item.status)}
              </div>
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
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
          <div className="inline-flex items-center gap-4 px-6 py-4 bg-blue-50 border border-blue-200 rounded-xl">
            <MapPin className="w-5 h-5 text-blue-900" />
            <p className="text-gray-700">
              Don't see your city? V2G is expanding rapidly across India
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
