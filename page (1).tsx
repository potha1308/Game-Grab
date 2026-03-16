'use client';

import { useState } from 'react';
import { Shield, MapPin, DollarSign, Calendar } from 'lucide-react';

// Mock ticket data
const MOCK_TICKETS = [
  {
    id: 1,
    game: 'Florida vs Georgia',
    date: 'Nov 2, 2026',
    section: 'Section 12, Row 15',
    price: 85,
    seller: 'Jake M.',
    verified: true,
    image: '🏈',
  },
  {
    id: 2,
    game: 'Florida vs Tennessee',
    date: 'Sep 21, 2026',
    section: 'Section 34, Row 8',
    price: 120,
    seller: 'Sarah K.',
    verified: true,
    image: '🏈',
  },
  {
    id: 3,
    game: 'Florida vs LSU',
    date: 'Oct 12, 2026',
    section: 'Section 18, Row 22',
    price: 95,
    seller: 'Mike D.',
    verified: true,
    image: '🏈',
  },
  {
    id: 4,
    game: 'Florida vs Kentucky',
    date: 'Sep 14, 2026',
    section: 'Section 45, Row 5',
    price: 65,
    seller: 'Emma R.',
    verified: true,
    image: '🏈',
  },
  {
    id: 5,
    game: 'Florida vs South Carolina',
    date: 'Nov 16, 2026',
    section: 'Section 27, Row 12',
    price: 75,
    seller: 'Chris P.',
    verified: true,
    image: '🏈',
  },
  {
    id: 6,
    game: 'Florida vs Alabama',
    date: 'Oct 5, 2026',
    section: 'Section 8, Row 3',
    price: 150,
    seller: 'Alex T.',
    verified: true,
    image: '🏈',
  },
];

export default function BrowsePage() {
  const [priceFilter, setPriceFilter] = useState('all');
  const [selectedGame, setSelectedGame] = useState('all');

  // Get unique games
  const games = ['all', ...new Set(MOCK_TICKETS.map(t => t.game))];

  // Filter tickets
  const filteredTickets = MOCK_TICKETS.filter(ticket => {
    const gameMatch = selectedGame === 'all' || ticket.game === selectedGame;
    const priceMatch = 
      priceFilter === 'all' ||
      (priceFilter === 'under75' && ticket.price < 75) ||
      (priceFilter === '75-100' && ticket.price >= 75 && ticket.price <= 100) ||
      (priceFilter === 'over100' && ticket.price > 100);
    
    return gameMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🎟️</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">GAME GRAB</span>
            </a>
            <a href="/sell" className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700">
              Sell Ticket
            </a>
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">Browse Tickets</h1>
        <p className="text-gray-600 mb-8">All sellers are verified UF students</p>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Game Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Game
              </label>
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
              >
                {games.map(game => (
                  <option key={game} value={game}>
                    {game === 'all' ? 'All Games' : game}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Range
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
              >
                <option value="all">All Prices</option>
                <option value="under75">Under $75</option>
                <option value="75-100">$75 - $100</option>
                <option value="over100">Over $100</option>
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Ticket Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTickets.map(ticket => (
            <div key={ticket.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-200">
              {/* Ticket Image/Icon */}
              <div className="bg-gradient-to-br from-orange-500 to-blue-600 h-40 flex items-center justify-center text-6xl">
                {ticket.image}
              </div>

              {/* Ticket Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg text-gray-900">{ticket.game}</h3>
                  <span className="text-2xl font-bold text-orange-600">${ticket.price}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {ticket.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    {ticket.section}
                  </div>
                </div>

                {/* Seller Info */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-orange-600">
                        {ticket.seller.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{ticket.seller}</div>
                      {ticket.verified && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <Shield className="w-3 h-3" />
                          Verified Gator
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Buy Button */}
                <button className="w-full mt-4 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 font-semibold flex items-center justify-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Buy Securely
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTickets.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎟️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tickets found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Why GAME GRAB is Safe</h3>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>✓ All sellers verified with .edu email</li>
                <li>✓ Payments held in escrow until you receive ticket</li>
                <li>✓ Zero fraud cases in first 30 days</li>
                <li>✓ Built by students, for students</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
