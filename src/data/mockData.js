export const contacts = [
  { id: 1, name: "Sarah Chen", company: "TechFlow Inc", role: "VP Engineering", email: "sarah@techflow.com", phone: "(555) 101-2001", lastInteraction: "2026-02-28", stage: "Proposal", dealValue: 45000, avatar: "SC" },
  { id: 2, name: "Marcus Johnson", company: "DataWave Corp", role: "CTO", email: "marcus@datawave.com", phone: "(555) 202-3002", lastInteraction: "2026-02-27", stage: "Negotiation", dealValue: 120000, avatar: "MJ" },
  { id: 3, name: "Emily Rodriguez", company: "CloudNine SaaS", role: "Head of Product", email: "emily@cloudnine.io", phone: "(555) 303-4003", lastInteraction: "2026-03-01", stage: "Lead", dealValue: 30000, avatar: "ER" },
  { id: 4, name: "David Kim", company: "InnovateLab", role: "CEO", email: "david@innovatelab.co", phone: "(555) 404-5004", lastInteraction: "2026-02-25", stage: "Qualified", dealValue: 85000, avatar: "DK" },
  { id: 5, name: "Lisa Thompson", company: "ScaleUp AI", role: "Director of Ops", email: "lisa@scaleupai.com", phone: "(555) 505-6005", lastInteraction: "2026-02-26", stage: "Closed Won", dealValue: 65000, avatar: "LT" },
  { id: 6, name: "James Park", company: "NexGen Solutions", role: "VP Sales", email: "james@nexgen.io", phone: "(555) 606-7006", lastInteraction: "2026-02-20", stage: "Closed Lost", dealValue: 40000, avatar: "JP" },
  { id: 7, name: "Anna Petrov", company: "QuantumLeap", role: "CRO", email: "anna@quantumleap.dev", phone: "(555) 707-8007", lastInteraction: "2026-02-28", stage: "Lead", dealValue: 55000, avatar: "AP" },
  { id: 8, name: "Robert Chang", company: "ByteForge", role: "Engineering Manager", email: "robert@byteforge.io", phone: "(555) 808-9008", lastInteraction: "2026-03-01", stage: "Proposal", dealValue: 95000, avatar: "RC" },
  { id: 9, name: "Michelle Torres", company: "AgilePrime", role: "Product Lead", email: "michelle@agileprime.com", phone: "(555) 909-0009", lastInteraction: "2026-02-24", stage: "Negotiation", dealValue: 72000, avatar: "MT" },
  { id: 10, name: "Kevin O'Brien", company: "PeakStack", role: "Founder", email: "kevin@peakstack.co", phone: "(555) 010-1110", lastInteraction: "2026-02-22", stage: "Qualified", dealValue: 110000, avatar: "KO" },
  { id: 11, name: "Diana Walsh", company: "Streamline AI", role: "VP Product", email: "diana@streamlineai.com", phone: "(555) 111-2221", lastInteraction: "2026-02-27", stage: "Closed Won", dealValue: 88000, avatar: "DW" },
  { id: 12, name: "Carlos Mendez", company: "FlexOps", role: "COO", email: "carlos@flexops.io", phone: "(555) 212-3332", lastInteraction: "2026-02-19", stage: "Closed Lost", dealValue: 35000, avatar: "CM" },
];

export const stages = ["Lead", "Qualified", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];

export const stageColors = {
  "Lead": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Qualified": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Proposal": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Negotiation": "bg-rose-500/20 text-rose-400 border-rose-500/30",
  "Closed Won": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Closed Lost": "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export const stageBorderColors = {
  "Lead": "border-t-blue-500",
  "Qualified": "border-t-purple-500",
  "Proposal": "border-t-amber-500",
  "Negotiation": "border-t-rose-500",
  "Closed Won": "border-t-emerald-500",
  "Closed Lost": "border-t-gray-500",
};

export const activities = [
  { id: 1, type: "call", contact: "Sarah Chen", description: "Discussed technical requirements for API integration", time: "2026-02-28 14:30", icon: "phone" },
  { id: 2, type: "email", contact: "Marcus Johnson", description: "Sent revised proposal with volume discount", time: "2026-02-28 11:15", icon: "mail" },
  { id: 3, type: "meeting", contact: "David Kim", description: "Product demo - showed analytics dashboard", time: "2026-02-27 16:00", icon: "users" },
  { id: 4, type: "call", contact: "Michelle Torres", description: "Follow-up on contract terms", time: "2026-02-27 10:30", icon: "phone" },
  { id: 5, type: "email", contact: "Anna Petrov", description: "Initial outreach with case study", time: "2026-02-26 09:00", icon: "mail" },
  { id: 6, type: "meeting", contact: "Robert Chang", description: "Technical deep-dive with engineering team", time: "2026-02-26 15:00", icon: "users" },
  { id: 7, type: "call", contact: "Kevin O'Brien", description: "Discovery call - mapped pain points", time: "2026-02-25 13:45", icon: "phone" },
  { id: 8, type: "email", contact: "Lisa Thompson", description: "Sent onboarding welcome package", time: "2026-02-25 08:30", icon: "mail" },
];

export const forecastData = [
  { month: "Sep", actual: 45000, forecast: 42000 },
  { month: "Oct", actual: 62000, forecast: 58000 },
  { month: "Nov", actual: 78000, forecast: 75000 },
  { month: "Dec", actual: 55000, forecast: 68000 },
  { month: "Jan", actual: 91000, forecast: 85000 },
  { month: "Feb", actual: 153000, forecast: 110000 },
  { month: "Mar", actual: null, forecast: 135000 },
  { month: "Apr", actual: null, forecast: 155000 },
  { month: "May", actual: null, forecast: 170000 },
];