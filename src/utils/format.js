export function isoDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayIso() {
  return isoDate(new Date());
}

export function formatEuro(amount) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function formatGroupLabel(dateStr) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (dateStr === isoDate(today)) return "Aujourd'hui";
  if (dateStr === isoDate(yesterday)) return "Hier";

  const [year, month, day] = dateStr.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
  }).format(new Date(year, month - 1, day));
}

function parseIsoDateParts(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return { year, month: month - 1, day };
}

export function isSameMonth(dateStr, reference = new Date()) {
  const { year, month } = parseIsoDateParts(dateStr);
  return month === reference.getMonth() && year === reference.getFullYear();
}

export function isSameDay(dateStr, reference = new Date()) {
  return dateStr === isoDate(reference);
}

export function isSameYear(dateStr, reference = new Date()) {
  const { year } = parseIsoDateParts(dateStr);
  return year === reference.getFullYear();
}

export function groupByCategory(expenses) {
  const stats = new Map();
  let grandTotal = 0;
  for (const e of expenses) {
    grandTotal += e.amount;
    const prev = stats.get(e.category) || { total: 0, count: 0 };
    prev.total += e.amount;
    prev.count += 1;
    stats.set(e.category, prev);
  }
  return [...stats.entries()]
    .map(([category, { total, count }]) => ({
      category,
      total,
      count,
      percent: grandTotal > 0 ? (total / grandTotal) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function groupByDay(expenses) {
  const sorted = [...expenses].sort(
    (a, b) => new Date(b.spent_at) - new Date(a.spent_at) || b.id - a.id
  );
  const groups = [];
  for (const e of sorted) {
    const label = formatGroupLabel(e.spent_at);
    let group = groups.find((g) => g.label === label);
    if (!group) {
      group = { label, items: [] };
      groups.push(group);
    }
    group.items.push(e);
  }
  return groups;
}
