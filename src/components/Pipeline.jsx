export default function Pipeline({ contacts, stages, stageColors, stageBorderColors }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {stages.map((stage) => {
        const stageContacts = contacts.filter((c) => c.stage === stage);
        const total = stageContacts.reduce((s, c) => s + c.dealValue, 0);
        return (
          <div key={stage} className={`bg-gray-900 border border-gray-800 rounded-xl overflow-hidden border-t-2 ${stageBorderColors[stage]}`}>
            <div className="p-3 border-b border-gray-800">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold">{stage}</h3>
                <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full">{stageContacts.length}</span>
              </div>
              <p className="text-xs text-gray-400">${total.toLocaleString()}</p>
            </div>
            <div className="p-2 space-y-2 max-h-[400px] overflow-y-auto">
              {stageContacts.map((c) => (
                <div key={c.id} className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-3 hover:border-gray-600 transition-all cursor-pointer group">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-[10px] font-bold">{c.avatar}</div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate group-hover:text-rose-400 transition-colors">{c.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{c.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-rose-400">${c.dealValue.toLocaleString()}</span>
                    <span className="text-[10px] text-gray-500">{c.role}</span>
                  </div>
                </div>
              ))}
              {stageContacts.length === 0 && <p className="text-xs text-gray-600 text-center py-4">No deals</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}