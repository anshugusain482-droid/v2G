import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, IndianRupee, Zap } from 'lucide-react';

const CITIES = [
  { name: 'Kerala', rate: 6.5, status: 'Pilot Active' },
  { name: 'Delhi', rate: 7.2, status: 'Trials Ongoing' },
  { name: 'Bengaluru', rate: 6.8, status: 'Coming Soon' },
  { name: 'Mumbai', rate: 7.5, status: 'Coming Soon' },
  { name: 'Hyderabad', rate: 6.3, status: 'Coming Soon' },
];

export function EarningsCalculator() {
  const [city, setCity] = useState('');
  const [batteryCapacity, setBatteryCapacity] = useState('');
  const [dailyHours, setDailyHours] = useState('');
  const [earnings, setEarnings] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const calculateEarnings = () => {
    if (!city || !batteryCapacity || !dailyHours) return;

    const selectedCity = CITIES.find(c => c.name === city);
    if (!selectedCity) return;

    // Calculation logic:
    // Assume 70% battery efficiency, 25 days/month usage
    // Earnings = Battery Capacity * Daily Hours * 0.7 * Rate * 25 days
    const monthlyEarnings = 
      parseFloat(batteryCapacity) * 
      parseFloat(dailyHours) * 
      0.7 * 
      selectedCity.rate * 
      25;

    setEarnings(Math.round(monthlyEarnings));
    setShowResult(true);
  };

  return (
    <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-blue-900 mb-4">
            <Calculator className="w-6 h-6" />
            <span className="text-sm uppercase tracking-wider font-medium">Interactive Tool</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Estimate Your V2G Earnings
          </h2>
          <p className="text-gray-600 text-lg">
            See how much you could earn by selling energy back to the grid
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
        >
          <div className="grid gap-6 mb-8">
            {/* City Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Your City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all text-gray-900"
              >
                <option value="">Choose a city...</option>
                {CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} - {c.status}
                  </option>
                ))}
              </select>
            </div>

            {/* Battery Capacity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Battery Capacity (kWh)
              </label>
              <input
                type="number"
                value={batteryCapacity}
                onChange={(e) => setBatteryCapacity(e.target.value)}
                placeholder="e.g., 40"
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all text-gray-900"
              />
            </div>

            {/* Daily Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Available Hours
              </label>
              <input
                type="number"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                placeholder="e.g., 4"
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all text-gray-900"
              />
            </div>
          </div>

          <button
            onClick={calculateEarnings}
            className="w-full py-4 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Calculate Earnings
          </button>

          {/* Results */}
          {showResult && earnings !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl"
            >
              <div className="text-center">
                <p className="text-gray-600 mb-2">Estimated Monthly Earnings</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <IndianRupee className="w-8 h-8 text-green-600" />
                  <span className="text-5xl font-bold text-green-600">
                    {earnings.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Based on pilot data and average electricity rates in {city}
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-gray-500 mt-6"
        >
          * Estimates based on 70% battery efficiency and 25 days of monthly usage
        </motion.p>
      </div>
    </section>
  );
}
