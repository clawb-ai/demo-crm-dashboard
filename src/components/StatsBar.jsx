export default function StatsBar({ totalPipeline, winRate, avgDealSize, totalDeals, wonDeals }) {
  const stats = [
    { label: "Pipeline Value", value: "$" + totalPipeline.toLocaleString(), icon: "chart", color: "from-rose-500 to-pink-600" },
    { label: "Win Rate", value: winRate + "%", icon: "check", color: "from-emerald-500 to-green-600" },
    { label: "Avg Deal Size", value: "$" + avgDealSize.toLocaleString(), icon: "dollar", color: "from-amber-500 to-orange-600" },
    { label: "Total Deals", value: totalDeals, icon: "users", color: "from-blue-500 to-indigo-600" },
    { label: "Won Deals", value: wonDeals, icon: "trophy", color: "from-purple-500 to-violet-600" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 uppercase tracking-wider">{s.label}</span>
            <div className={`w-8 h-8 bg-gradient-to-br ${s.color} rounded-lg flex items-center justify-center opacity-80`}>
              <span className="text-xs">&#9679;</span>
            </div>
          </div>
          <p className="text-2xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}