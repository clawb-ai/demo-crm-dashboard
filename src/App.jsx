import { useState } from "react";
import { contacts as initialContacts, stages, stageColors, stageBorderColors, activities, forecastData } from "./data/mockData";
import StatsBar from "./components/StatsBar";
import Pipeline from "./components/Pipeline";
import ActivityTimeline from "./components/ActivityTimeline";
import ForecastChart from "./components/ForecastChart";
import ContactList from "./components/ContactList";
import AddContactModal from "./components/AddContactModal";

function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [filterStage, setFilterStage] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState("pipeline");

  const filtered = contacts.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase());
    const matchStage = filterStage === "All" || c.stage === filterStage;
    return matchSearch && matchStage;
  });

  const totalPipeline = contacts.filter(c => !["Closed Won","Closed Lost"].includes(c.stage)).reduce((s, c) => s + c.dealValue, 0);
  const wonDeals = contacts.filter(c => c.stage === "Closed Won");
  const lostDeals = contacts.filter(c => c.stage === "Closed Lost");
  const winRate = wonDeals.length + lostDeals.length > 0 ? Math.round((wonDeals.length / (wonDeals.length + lostDeals.length)) * 100) : 0;
  const avgDealSize = contacts.length > 0 ? Math.round(contacts.reduce((s, c) => s + c.dealValue, 0) / contacts.length) : 0;

  const addContact = (contact) => {
    setContacts([...contacts, { ...contact, id: contacts.length + 1, avatar: contact.name.split(" ").map(n => n[0]).join("") }]);
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center font-bold text-sm">CRM</div>
            <h1 className="text-xl font-bold">Pipeline Pro</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input type="text" placeholder="Search contacts..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 pl-10 text-sm w-64 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 placeholder-gray-500" />
              <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <select value={filterStage} onChange={(e) => setFilterStage(e.target.value)} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-500">
              <option value="All">All Stages</option>
              {stages.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => setShowAddModal(true)} className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add Contact
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        <StatsBar totalPipeline={totalPipeline} winRate={winRate} avgDealSize={avgDealSize} totalDeals={contacts.length} wonDeals={wonDeals.length} />

        <div className="flex gap-2 border-b border-gray-800 pb-0">
          {[["pipeline","Pipeline"],["contacts","Contacts"],["forecast","Forecast"]].map(([key,label]) => (
            <button key={key} onClick={() => setActiveTab(key)} className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${activeTab === key ? "border-rose-500 text-rose-400" : "border-transparent text-gray-400 hover:text-gray-200"}`}>{label}</button>
          ))}
        </div>

        {activeTab === "pipeline" && (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="xl:col-span-3">
              <Pipeline contacts={filtered} stages={stages} stageColors={stageColors} stageBorderColors={stageBorderColors} />
            </div>
            <div>
              <ActivityTimeline activities={activities} />
            </div>
          </div>
        )}

        {activeTab === "contacts" && <ContactList contacts={filtered} stageColors={stageColors} />}

        {activeTab === "forecast" && <ForecastChart data={forecastData} />}
      </main>

      {showAddModal && <AddContactModal stages={stages} onAdd={addContact} onClose={() => setShowAddModal(false)} />}
    </div>
  );
}

export default App;