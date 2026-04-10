import { useMemo } from 'react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, IndianRupee } from 'lucide-react';

export function DemandPricing() {
  const demandData = useMemo(() => [
    { time: '12 AM', demand: 30, price: 4 },
    { time: '3 AM', demand: 25, price: 4 },
    { time: '6 AM', demand: 60, price: 6 },
    { time: '9 AM', demand: 85, price: 7 },
    { time: '12 PM', demand: 75, price: 6 },
    { time: '3 PM', demand: 70, price: 6 },
    { time: '6 PM', demand: 95, price: 8 },
    { time: '9 PM', demand: 90, price: 8 },
  ], []);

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
            <TrendingUp className="w-6 h-6" />
            <span className="text-sm uppercase tracking-wider font-medium">Market Insights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Electricity Demand & Price Insights
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Understand when to sell your energy to maximize earnings
          </p>
        </motion.div>

        <motion.div
          key="demand-chart-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
        >
          {/* Price Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Low Demand</span>
                <div className="flex items-center gap-1 text-blue-900">
                  <IndianRupee className="w-4 h-4" />
                  <span className="text-2xl font-bold">4</span>
                  <span className="text-sm">/unit</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">12 AM - 6 AM</p>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Peak Demand</span>
                <div className="flex items-center gap-1 text-green-700">
                  <IndianRupee className="w-4 h-4" />
                  <span className="text-2xl font-bold">8</span>
                  <span className="text-sm">/unit</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">6 PM - 10 PM</p>
            </div>
          </div>

          {/* Chart */}
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demandData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="v2gDemandGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" label={{ value: 'Demand (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="demand"
                  stroke="#1e3a8a"
                  strokeWidth={2}
                  fill="url(#v2gDemandGrad)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Explanation */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700 text-center">
              💡 <strong>Pro Tip:</strong> Sell energy during peak demand hours (6 PM - 10 PM) to maximize earnings
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
