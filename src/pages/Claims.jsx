import Navbar from '../components/Navbar';
import Card from '../components/Card';

export default function Claims() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">💰 Claims & Payouts</h1>
          <p className="text-gray-400">Your automatic claim settlements</p>
        </div>

        {/* Success Banner */}
        <Card className="mb-8 bg-gradient-to-r from-neon-green/20 to-neon-cyan/20 border-neon-green/30">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-neon-green/30 flex items-center justify-center">
              <svg className="w-10 h-10 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-neon-green/30 text-neon-green text-sm font-medium">
                  SUCCESS
                </span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white mb-1">Rain detected in your zone</p>
              <p className="text-gray-400">Automatic claim triggered by AI weather monitoring</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Amount Credited</p>
              <p className="text-5xl font-bold text-neon-green">₹320</p>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Total Claims This Month</p>
              <p className="text-3xl font-bold text-white">3</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Total Payouts</p>
              <p className="text-3xl font-bold text-neon-green">₹890</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Next Eligible Claim</p>
              <p className="text-3xl font-bold text-white">24h</p>
            </div>
          </Card>
        </div>

        {/* Recent Claims */}
        <Card>
          <h3 className="text-lg font-semibold text-white mb-4">📋 Recent Claims</h3>
          <div className="space-y-4">
            {/* Claim 1 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-neon-green/30">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <span className="text-xl">🌧️</span>
                </div>
                <div>
                  <p className="font-medium text-white">Heavy Rain</p>
                  <p className="text-sm text-gray-400">Zone: Vijayawada Central</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-neon-green">+₹320</p>
                <p className="text-xs text-gray-500">Today, 2:30 PM</p>
              </div>
            </div>

            {/* Claim 2 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <span className="text-xl">🏭</span>
                </div>
                <div>
                  <p className="font-medium text-white">High Pollution (AQI 165)</p>
                  <p className="text-sm text-gray-400">Zone: Vijayawada East</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-neon-green">+₹270</p>
                <p className="text-xs text-gray-500">Yesterday</p>
              </div>
            </div>

            {/* Claim 3 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <span className="text-xl">🚗</span>
                </div>
                <div>
                  <p className="font-medium text-white">Heavy Traffic</p>
                  <p className="text-sm text-gray-400">Zone: MG Road</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-neon-green">+₹300</p>
                <p className="text-xs text-gray-500">Jan 18, 2026</p>
              </div>
            </div>
          </div>
        </Card>

        {/* How it works */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">⚡ How Automatic Claims Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-cyan/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🌧️</span>
              </div>
              <p className="text-sm font-medium text-white">1. Weather Alert</p>
              <p className="text-xs text-gray-400 mt-1">AI detects adverse conditions</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📍</span>
              </div>
              <p className="text-sm font-medium text-white">2. Location Match</p>
              <p className="text-xs text-gray-400 mt-1">Your zone is flagged</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-sm font-medium text-white">3. Instant Verify</p>
              <p className="text-xs text-gray-400 mt-1">AI validates automatically</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-green/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <p className="text-sm font-medium text-white">4. Instant Payout</p>
              <p className="text-xs text-gray-400 mt-1">Money credited immediately</p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
