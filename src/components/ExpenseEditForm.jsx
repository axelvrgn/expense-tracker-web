import { useState } from "react";
import CategoryChips from "./CategoryChips.jsx";
import { parseAmountInput } from "../utils/validation.js";
import { styles } from "../styles/tokens.js";

export default function ExpenseEditForm({ expense, onSave, onCancel }) {
  const [amount, setAmount] = useState(String(expense.amount).replace(".", ","));
  const [category, setCategory] = useState(expense.category);
  const [note, setNote] = useState(expense.note || "");
  const [spentAt, setSpentAt] = useState(expense.spent_at);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseAmountInput(amount);
    if (parsed === null) {
      setError("Entre un montant valide.");
      return;
    }
    if (!spentAt) {
      setError("Entre une date valide.");
      return;
    }
    onSave({ amount: parsed, category, note, spent_at: spentAt });
  }

  return (
    <form onSubmit={handleSubmit} style={styles.editRow}>
      <div style={styles.formRow}>
        <input
          type="date"
          value={spentAt}
          onChange={(e) => {
            setSpentAt(e.target.value);
            if (error) setError("");
          }}
          style={styles.dateInput}
          aria-label="Date de la dépense"
        />
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            if (error) setError("");
          }}
          placeholder="0,00"
          style={styles.amountInput}
          aria-label="Montant en euros"
          autoFocus
        />
      </div>

      <div style={styles.formRow}>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optionnel)"
          style={styles.noteInput}
          aria-label="Note"
        />
      </div>

      <CategoryChips selected={category} onSelect={setCategory} />

      {error && <div style={styles.errorText}>{error}</div>}

      <div style={styles.editActions}>
        <button type="button" onClick={onCancel} style={styles.cancelButton}>
          Annuler
        </button>
        <button type="submit" style={styles.addButton}>
          Enregistrer
        </button>
      </div>
    </form>
  );
}
