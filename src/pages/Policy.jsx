import { useState } from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';

export default function Policy() {
  const [planActivated, setPlanActivated] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">💼 Your Policy</h1>
          <p className="text-gray-400">Manage your AI-powered insurance plan</p>
        </div>

        {/* Current Plan */}
        <Card className="mb-8 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border-neon-cyan/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-xl font-bold text-white">Basic Plan</p>
                  <span className="px-2 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs font-medium">
                    AI Recommended
                  </span>
                </div>
                <p className="text-gray-400">Active since Jan 15, 2026</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-4xl font-bold text-neon-green">₹42<span className="text-lg text-gray-400">/week</span></p>
            </div>
          </div>
        </Card>

        {/* Coverage Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-green/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-1">Daily Coverage</p>
              <p className="text-2xl font-bold text-white">₹500</p>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-1">Max Days/Year</p>
              <p className="text-2xl font-bold text-white">30</p>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-neon-cyan/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-1">Claim Processing</p>
              <p className="text-2xl font-bold text-white">Instant</p>
            </div>
          </Card>
        </div>

        {/* Coverage Events */}
        <Card className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">🛡️ What's Covered</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { icon: '🌧️', event: 'Heavy Rain', status: 'Active' },
              { icon: '🏭', event: 'High Pollution (AQI > 150)', status: 'Active' },
              { icon: '🚗', event: 'Heavy Traffic', status: 'Active' },
              { icon: '🔥', event: 'Extreme Heat', status: 'Active' },
              { icon: '🌪️', event: 'Storm Conditions', status: 'Active' },
              { icon: '🚴', event: 'Accident/Health', status: 'Coming Soon' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-300">{item.event}</span>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  item.status === 'Active' 
                    ? 'bg-neon-green/20 text-neon-green' 
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Button */}
        {!planActivated ? (
          <Card className="text-center">
            <p className="text-gray-400 mb-4">Ready to upgrade your protection?</p>
            <button 
              onClick={() => setPlanActivated(true)}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-black font-bold text-lg hover:shadow-neon-cyan/30 transition-all duration-300 hover:scale-[1.02]"
            >
              Activate Plan
            </button>
          </Card>
        ) : (
          <Card className="text-center bg-gradient-to-r from-neon-green/10 to-neon-cyan/10 border-neon-green/30">
            <div className="w-16 h-16 rounded-full bg-neon-green/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xl font-semibold text-white mb-2">Plan Activated! 🎉</p>
            <p className="text-gray-400">You're now protected with SmartShield AI</p>
          </Card>
        )}
      </main>
    </div>
  );
}
