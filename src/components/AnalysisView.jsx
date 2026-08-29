import { useMemo, useState } from "react";
import { categoryById } from "../data/categories.js";
import {
  formatEuro,
  groupByCategory,
  isSameDay,
  isSameMonth,
  isSameYear,
} from "../utils/format.js";
import { styles } from "../styles/tokens.js";

const PERIODS = [
  { id: "jour", label: "Jour" },
  { id: "mois", label: "Mois" },
  { id: "annee", label: "Année" },
];

function filterByPeriod(expenses, period, now) {
  if (period === "jour") return expenses.filter((e) => isSameDay(e.spent_at, now));
  if (period === "annee") return expenses.filter((e) => isSameYear(e.spent_at, now));
  return expenses.filter((e) => isSameMonth(e.spent_at, now));
}

function periodLabel(period, now) {
  if (period === "jour") {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
  }
  if (period === "annee") {
    return new Intl.DateTimeFormat("fr-FR", { year: "numeric" }).format(now);
  }
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(now);
}

export default function AnalysisView({ expenses }) {
  const [period, setPeriod] = useState("mois");
  const now = useMemo(() => new Date(), []);

  const periodExpenses = useMemo(
    () => filterByPeriod(expenses, period, now),
    [expenses, period, now]
  );
  const total = useMemo(
    () => periodExpenses.reduce((sum, e) => sum + e.amount, 0),
    [periodExpenses]
  );
  const breakdown = useMemo(() => groupByCategory(periodExpenses), [periodExpenses]);

  return (
    <div>
      <div style={styles.chipsRow}>
        {PERIODS.map((p) => (
          <button
            type="button"
            key={p.id}
            onClick={() => setPeriod(p.id)}
            style={{
              ...styles.chip,
              background: period === p.id ? "var(--text-primary)" : "transparent",
              borderColor: "var(--border-strong)",
              color: period === p.id ? "var(--paper)" : "var(--text-secondary)",
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={styles.hero}>
        <div style={styles.heroAmount}>{formatEuro(total)}</div>
        <div style={styles.heroSub}>
          {periodLabel(period, now)} · {periodExpenses.length} dépense
          {periodExpenses.length > 1 ? "s" : ""}
        </div>
      </div>

      {breakdown.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyTitle}>Aucune dépense sur cette période</div>
        </div>
      ) : (
        <div style={styles.list}>
          {breakdown.map((b) => {
            const cat = categoryById[b.category];
            return (
              <div key={b.category} style={styles.breakdownRow}>
                <div style={styles.breakdownTop}>
                  <span style={styles.breakdownLabel}>
                    <span style={styles.chipIcon} aria-hidden="true">
                      {cat.icon}
                    </span>
                    <span style={styles.rowCategory}>{cat.label}</span>
                  </span>
                  <span style={styles.rowAmount}>{formatEuro(b.total)}</span>
                </div>
                <div style={styles.breakdownBarTrack}>
                  <div
                    style={{
                      ...styles.breakdownBarFill,
                      width: `${b.percent}%`,
                    }}
                  />
                </div>
                <div style={styles.breakdownMeta}>
                  {b.count} dépense{b.count > 1 ? "s" : ""} · {b.percent.toFixed(0)}%
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
