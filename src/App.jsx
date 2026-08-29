import { useMemo, useState } from "react";
import { useExpenses } from "./hooks/useExpenses.js";
import { formatEuro, isSameMonth } from "./utils/format.js";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import AnalysisView from "./components/AnalysisView.jsx";
import DataTransfer from "./components/DataTransfer.jsx";
import { styles } from "./styles/tokens.js";

const globalStyles = `
  .expense-row { transition: background 0.12s ease; }
  .expense-row:hover { background: var(--paper-2); }
  .expense-row:hover .delete-btn { opacity: 1; }
  .delete-btn { opacity: 0; transition: opacity 0.12s ease; }
  .tab-button { outline: none; }
  .tab-button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
`;

export default function App() {
  const {
    expenses,
    addExpense,
    deleteExpense,
    deleteExpenses,
    updateExpense,
    importExpenses,
  } = useExpenses();
  const [view, setView] = useState("suivi");

  const currentMonthExpenses = useMemo(
    () => expenses.filter((e) => isSameMonth(e.spent_at)),
    [expenses],
  );

  const total = useMemo(
    () => currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    [currentMonthExpenses],
  );

  const monthLabel = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div style={styles.page}>
      <style>{globalStyles}</style>

      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.monthLabel}>{monthLabel}</span>
        </div>

        <div style={styles.tabBar}>
          <button
            type="button"
            className="tab-button"
            onClick={() => setView("suivi")}
            style={{
              ...styles.tabButton,
              ...(view === "suivi" ? styles.tabButtonActive : {}),
            }}
          >
            Suivi
          </button>
          <button
            type="button"
            className="tab-button"
            onClick={() => setView("analyse")}
            style={{
              ...styles.tabButton,
              ...(view === "analyse" ? styles.tabButtonActive : {}),
            }}
          >
            Analyse
          </button>
        </div>

        {view === "suivi" ? (
          <>
            <div style={styles.hero}>
              <div style={styles.heroAmount}>{formatEuro(total)}</div>
              <div style={styles.heroSub}>
                dépensé ce mois-ci · {currentMonthExpenses.length} dépense
                {currentMonthExpenses.length > 1 ? "s" : ""}
              </div>
            </div>

            <ExpenseForm onAdd={addExpense} />
            <ExpenseList
              expenses={currentMonthExpenses}
              onDelete={deleteExpense}
              onBulkDelete={deleteExpenses}
              onUpdate={updateExpense}
            />
          </>
        ) : (
          <AnalysisView expenses={expenses} />
        )}

        <DataTransfer expenses={expenses} onImport={importExpenses} />

        <div style={styles.footnote}>
          Données stockées localement dans ce navigateur (localStorage) —
          propres à cet appareil.
        </div>
      </div>
    </div>
  );
}
