export default function ContactList({ contacts, stageColors }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Contact</th>
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Company</th>
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Role</th>
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Stage</th>
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Deal Value</th>
            <th className="text-left text-xs text-gray-400 uppercase tracking-wider px-4 py-3">Last Contact</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors cursor-pointer">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-xs font-bold">{c.avatar}</div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-gray-300">{c.company}</td>
              <td className="px-4 py-3 text-sm text-gray-400">{c.role}</td>
              <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full border ${stageColors[c.stage]}`}>{c.stage}</span></td>
              <td className="px-4 py-3 text-sm font-medium text-rose-400">${c.dealValue.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{c.lastInteraction}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}