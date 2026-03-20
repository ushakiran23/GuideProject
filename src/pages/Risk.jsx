import Navbar from '../components/Navbar';
import Card from '../components/Card';

export default function Risk() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">🧠 Risk Analyzer</h1>
          <p className="text-gray-400">AI-powered risk assessment for your delivery zone</p>
        </div>

        {/* Main Risk Score */}
        <Card className="mb-8 bg-gradient-to-br from-card-bg to-red-900/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-gray-400 text-sm mb-2">Current Risk Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold text-red-400">8</span>
                <span className="text-3xl text-gray-500">/10</span>
              </div>
              <p className="text-red-300 mt-2">High Risk Zone</p>
            </div>
            
            <div className="w-32 h-32 relative">
              {/* Circular progress */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#1f2937"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="8"
                  strokeDasharray="283"
                  strokeDashoffset="57"
                  strokeLinecap="round"
                  className="animate-pulse"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">80%</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Risk Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Location */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-xl font-semibold text-white">Vijayawada</p>
              </div>
            </div>
          </Card>

          {/* Rain Probability */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Rain Probability</p>
                <p className="text-xl font-semibold text-blue-400">70%</p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </Card>

          {/* AQI */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Air Quality Index (AQI)</p>
                <p className="text-xl font-semibold text-yellow-400">180</p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </Card>

          {/* Traffic Risk */}
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Traffic Risk</p>
                <p className="text-xl font-semibold text-red-400">High</p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="bg-gradient-to-r from-neon-purple/10 to-neon-cyan/10 border-neon-purple/30">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="text-neon-purple">🤖</span> AI Insights
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-red-400">⚠️</span>
              <p className="text-gray-300">Heavy rain expected in the next 4 hours. Consider pausing deliveries in outdoor zones.</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-400">📊</span>
              <p className="text-gray-300">AQI levels are unhealthy. Mask recommended for all deliveries.</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon-cyan">💡</span>
              <p className="text-gray-300">Your risk is 23% higher than yesterday due to weather conditions.</p>
            </li>
          </ul>
        </Card>
      </main>
    </div>
  );
}
