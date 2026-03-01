import { useState } from "react";

export default function AddContactModal({ stages, onAdd, onClose }) {
  const [form, setForm] = useState({ name: "", company: "", role: "", email: "", phone: "", stage: "Lead", dealValue: "" , lastInteraction: new Date().toISOString().split("T")[0] });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.company) return;
    onAdd({ ...form, dealValue: Number(form.dealValue) || 0 });
  };

  const fields = [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "company", label: "Company", type: "text", required: true },
    { key: "role", label: "Role", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "dealValue", label: "Deal Value ($)", type: "number" },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold mb-4">Add New Contact</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="text-xs text-gray-400 mb-1 block">{f.label}{f.required && " *"}</label>
              <input type={f.type} value={form[f.key]} onChange={set(f.key)} required={f.required} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
            </div>
          ))}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Stage</label>
            <select value={form.stage} onChange={set("stage")} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rose-500">
              {stages.filter(s => !s.startsWith("Closed")).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg py-2 text-sm transition-colors">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 rounded-lg py-2 text-sm font-medium transition-all">Add Contact</button>
          </div>
        </form>
      </div>
    </div>
  );
}