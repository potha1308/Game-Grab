'use client';

import { useState } from 'react';
import { Shield, Users, DollarSign, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🎟️</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">GAME GRAB</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#how-it-works" className="text-gray-700 hover:text-orange-600">How It Works</a>
              <a href="#safety" className="text-gray-700 hover:text-orange-600">Safety</a>
              <a href="/browse" className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700">
                Browse Tickets
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Buy & Sell Tickets
            <span className="block text-orange-600">Without The Scams</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The only student ticket marketplace with university verification and escrow payments. 
            Zero fraud. Zero stress. Just gameday.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-4">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your.email@ufl.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
              />
              <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 font-semibold flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">Only .edu emails accepted</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-12">
            <div>
              <div className="text-3xl font-bold text-orange-600">300+</div>
              <div className="text-gray-600">Verified Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">$25K</div>
              <div className="text-gray-600">Safe Transactions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">0</div>
              <div className="text-gray-600">Fraud Cases</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Students Trust GAME GRAB</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">University Verified</h3>
              <p className="text-gray-600">
                Only .edu emails allowed. Every seller has a "Verified Student" badge.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Escrow Payments</h3>
              <p className="text-gray-600">
                Your money is held safely until you confirm you received the ticket.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Student Community</h3>
              <p className="text-gray-600">
                Built by students, for students. No corporate fees. Just safe exchanges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For Buyers */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-orange-600">For Buyers</h3>
              <div className="space-y-4">
                {[
                  'Verify your .edu email',
                  'Browse tickets from verified students',
                  'Pay securely (funds held in escrow)',
                  'Receive ticket via email',
                  'Confirm receipt → Seller gets paid'
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-orange-600 font-bold text-sm">{i + 1}</span>
                    </div>
                    <p className="text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* For Sellers */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-blue-600">For Sellers</h3>
              <div className="space-y-4">
                {[
                  'Verify your .edu email',
                  'List your ticket (takes <2 minutes)',
                  'Get notified when someone buys',
                  'Forward ticket email to buyer',
                  'Get paid instantly when confirmed'
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold text-sm">{i + 1}</span>
                    </div>
                    <p className="text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="bg-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">70% of Students Know Someone Who Got Scammed</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Don't be next. GAME GRAB protects every transaction with university verification and escrow payments.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span>University Email Verified</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span>Escrow Protected</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span>0 Fraud in 30 Days</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell Safely?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join 300+ students who've made the switch from Facebook Marketplace
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/browse" className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 font-semibold text-lg">
              Browse Tickets
            </a>
            <a href="/sell" className="bg-white border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-lg hover:bg-orange-50 font-semibold text-lg">
              Sell Your Ticket
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">GAME GRAB</h3>
              <p className="text-gray-400">
                Trust-based student ticket exchange. Built by students, for students.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/browse" className="hover:text-white">Browse Tickets</a></li>
                <li><a href="/sell" className="hover:text-white">Sell Tickets</a></li>
                <li><a href="/how-it-works" className="hover:text-white">How It Works</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: support@gamegrab.app</li>
                <li>
                  <a href="https://medium.com/@potha1308" target="_blank" className="hover:text-white">
                    Read the Story on Medium
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2026 GAME GRAB. Student project by <a href="https://github.com/potha1308" className="text-orange-500 hover:text-orange-400">Potha Yekula</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
