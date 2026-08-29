export const CATEGORIES = [
  { id: "alimentation", label: "Alimentation", icon: "🍽️" },
  { id: "transport", label: "Transport", icon: "🚗" },
  { id: "logement", label: "Logement", icon: "🏠" },
  { id: "loisirs", label: "Loisirs", icon: "🎮" },
  { id: "sante", label: "Santé", icon: "⚕️" },
  { id: "shopping", label: "Shopping", icon: "🛍️" },
  { id: "abonnements", label: "Abonnements", icon: "🔁" },
  { id: "autre", label: "Autre", icon: "📌" },
];

export const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
