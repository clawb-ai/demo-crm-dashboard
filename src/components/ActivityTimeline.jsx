const icons = {
  phone: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
  ),
  mail: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  ),
  users: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
};

const typeColors = { call: "text-blue-400 bg-blue-500/20", email: "text-rose-400 bg-rose-500/20", meeting: "text-purple-400 bg-purple-500/20" };

export default function ActivityTimeline({ activities }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
        Recent Activity
      </h3>
      <div className="space-y-3">
        {activities.map((a) => (
          <div key={a.id} className="flex gap-3 group">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColors[a.type]}`}>
              {icons[a.icon]}
            </div>
            <div className="min-w-0">
              <p className="text-sm"><span className="font-medium text-rose-400">{a.contact}</span></p>
              <p className="text-xs text-gray-400 truncate">{a.description}</p>
              <p className="text-[10px] text-gray-600 mt-0.5">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}