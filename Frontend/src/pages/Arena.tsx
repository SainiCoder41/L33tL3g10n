import React from 'react';

// Define the type for a leaderboard entry
interface LeaderboardEntry {
  id: number;
  rank: number;
  name: string;
  score: number;
  avatar: string;
  tier: 'Champion' | 'Elite' | 'Contender' | 'Rookie';
  change: number; // positive = up, negative = down, 0 = no change
}

// Generate fake data for the leaderboard
const generateFakeLeaderboardData = (): LeaderboardEntry[] => {
  const names = [
    "ShadowBlade", "NeonPhoenix", "VortexMaster", "CrimsonKnight", "FrostQueen",
    "ThunderGod", "SilentAssassin", "BlazeRunner", "MysticWizard", "IronFist",
    "StormWeaver", "DarkEcho", "LightBringer", "ChaosMaker", "PureHeart",
    "SteelWolf", "CrystalMage", "FlameDancer", "NightRaven", "SolarFlare"
  ];
  
  const tiers: LeaderboardEntry['tier'][] = ['Champion', 'Elite', 'Elite', 'Contender', 'Contender', 'Rookie'];
  
  return names.map((name, index) => {
    const rank = index + 1;
    // Higher rank = higher score, with some randomness
    const baseScore = Math.max(0, 10000 - (rank - 1) * 480);
    const randomVariation = Math.floor(Math.random() * 200) - 100;
    const score = Math.max(0, baseScore + randomVariation);
    
    // Determine tier based on rank
    let tier: LeaderboardEntry['tier'];
    if (rank <= 3) tier = 'Champion';
    else if (rank <= 8) tier = 'Elite';
    else if (rank <= 14) tier = 'Contender';
    else tier = 'Rookie';
    
    // Random rank change from last week (-5 to +5)
    const change = Math.floor(Math.random() * 11) - 5;
    
    return {
      id: rank,
      rank,
      name,
      score: Math.floor(score),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      tier,
      change,
    };
  });
};

const fakeData = generateFakeLeaderboardData();

// Helper function to get tier badge color
const getTierColor = (tier: LeaderboardEntry['tier']) => {
  switch (tier) {
    case 'Champion': return 'bg-yellow-500 text-yellow-950';
    case 'Elite': return 'bg-purple-500 text-purple-950';
    case 'Contender': return 'bg-blue-500 text-blue-950';
    case 'Rookie': return 'bg-green-500 text-green-950';
    default: return 'bg-gray-500 text-gray-950';
  }
};

// Helper for rank change indicator
const RankChange = ({ change }: { change: number }) => {
  if (change > 0) {
    return (
      <span className="flex items-center text-green-400 text-xs">
        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
        {change}
      </span>
    );
  } else if (change < 0) {
    return (
      <span className="flex items-center text-red-400 text-xs">
        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
        {Math.abs(change)}
      </span>
    );
  }
  return <span className="text-gray-500 text-xs">—</span>;
};

export function Arena() {
  // Get top 3 for podium display
  const topThree = fakeData.slice(0, 3);
  const restEntries = fakeData.slice(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-4">
            Champion's Arena
          </h1>
          <p className="text-gray-400 text-lg">Top competitors of the season</p>
          <div className="mt-4 inline-flex items-center gap-2 bg-gray-800/50 rounded-full px-4 py-2 backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Live Rankings</span>
          </div>
        </div>

        {/* Podium Section - Top 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-end">
          {/* 2nd Place */}
          <div className="order-2 md:order-1 transform hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-t from-gray-800 to-gray-700 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
              <div className="bg-silver-400 bg-gradient-to-r from-gray-300 to-gray-400 py-2 text-center">
                <span className="text-2xl font-bold text-gray-800">🥈 2ND</span>
              </div>
              <div className="p-6 text-center">
                <img 
                  src={topThree[1].avatar} 
                  alt={topThree[1].name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gray-400 shadow-lg"
                />
                <h3 className="text-xl font-bold text-white">{topThree[1].name}</h3>
                <p className="text-3xl font-bold text-gray-300 mt-2">{topThree[1].score.toLocaleString()}</p>
                <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${getTierColor(topThree[1].tier)}`}>
                  {topThree[1].tier}
                </span>
              </div>
            </div>
          </div>

          {/* 1st Place */}
          <div className="order-1 md:order-2 transform hover:scale-105 transition-transform duration-300 md:-mt-8">
            <div className="bg-gradient-to-t from-yellow-900/50 to-yellow-800/30 rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500">
              <div className="bg-gradient-to-r from-yellow-500 to-amber-500 py-3 text-center">
                <span className="text-3xl font-bold text-yellow-950">👑 1ST 👑</span>
              </div>
              <div className="p-6 text-center">
                <div className="relative">
                  <div className="absolute -top-2 -right-2 text-4xl animate-bounce">⭐</div>
                  <img 
                    src={topThree[0].avatar} 
                    alt={topThree[0].name}
                    className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-yellow-500 shadow-xl"
                  />
                </div>
                <h3 className="text-2xl font-bold text-yellow-400">{topThree[0].name}</h3>
                <p className="text-4xl font-bold text-yellow-300 mt-2">{topThree[0].score.toLocaleString()}</p>
                <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${getTierColor(topThree[0].tier)}`}>
                  {topThree[0].tier}
                </span>
              </div>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="order-3 transform hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-t from-gray-800 to-gray-700 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
              <div className="bg-bronze-400 bg-gradient-to-r from-amber-600 to-orange-600 py-2 text-center">
                <span className="text-2xl font-bold text-amber-950">🥉 3RD</span>
              </div>
              <div className="p-6 text-center">
                <img 
                  src={topThree[2].avatar} 
                  alt={topThree[2].name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-amber-600 shadow-lg"
                />
                <h3 className="text-xl font-bold text-white">{topThree[2].name}</h3>
                <p className="text-3xl font-bold text-gray-300 mt-2">{topThree[2].score.toLocaleString()}</p>
                <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${getTierColor(topThree[2].tier)}`}>
                  {topThree[2].tier}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of Leaderboard Table */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900/80 border-b border-gray-700">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">RANK</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">PLAYER</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">TIER</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">SCORE</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">CHANGE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {restEntries.map((entry) => (
                  <tr 
                    key={entry.id} 
                    className="hover:bg-gray-700/50 transition-colors duration-150 group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-lg font-bold text-gray-400">#{entry.rank}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img 
                          src={entry.avatar} 
                          alt={entry.name}
                          className="w-10 h-10 rounded-full bg-gray-700"
                        />
                        <span className="font-medium text-white group-hover:text-yellow-400 transition-colors">
                          {entry.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTierColor(entry.tier)}`}>
                        {entry.tier}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="font-mono text-lg font-bold text-gray-200">
                        {entry.score.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <RankChange change={entry.change} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-8 flex justify-between items-center text-sm text-gray-500">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Champion</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span>Elite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Contender</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Rookie</span>
            </div>
          </div>
          <div>
            Updated just now • {fakeData.length} active competitors
          </div>
        </div>
      </div>
    </div>
  );
}