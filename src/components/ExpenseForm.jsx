import { useState } from "react";
import CategoryChips from "./CategoryChips.jsx";
import { parseAmountInput } from "../utils/validation.js";
import { styles } from "../styles/tokens.js";

export default function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("alimentation");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseAmountInput(amount);
    if (parsed === null) {
      setError("Entre un montant valide.");
      return;
    }
    onAdd({ amount: parsed, category, note });
    setAmount("");
    setNote("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formRow}>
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
        />
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optionnel)"
          style={styles.noteInput}
          aria-label="Note"
        />
        <button type="submit" style={styles.addButton}>
          Ajouter
        </button>
      </div>

      <CategoryChips selected={category} onSelect={setCategory} />

      {error && <div style={styles.errorText}>{error}</div>}
    </form>
  );
}
