import { useState } from "react";
import { categoryById } from "../data/categories.js";
import { formatEuro, groupByDay } from "../utils/format.js";
import { styles } from "../styles/tokens.js";
import ExpenseEditForm from "./ExpenseEditForm.jsx";

export default function ExpenseList({ expenses, onDelete, onBulkDelete, onUpdate }) {
  const groups = groupByDay(expenses);
  const [editingId, setEditingId] = useState(null);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());

  if (groups.length === 0) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyTitle}>Aucune dépense ce mois-ci</div>
        <div style={styles.emptyBody}>Ajoute ta première dépense ci-dessus pour commencer.</div>
      </div>
    );
  }

  function toggleSelectionMode() {
    setSelectionMode((v) => !v);
    setSelectedIds(new Set());
  }

  function toggleSelected(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    setSelectedIds((prev) =>
      prev.size === expenses.length ? new Set() : new Set(expenses.map((e) => e.id))
    );
  }

  function handleDelete(item) {
    const cat = categoryById[item.category];
    const confirmed = window.confirm(
      `Supprimer la dépense ${cat.label} de ${formatEuro(item.amount)} ?`
    );
    if (confirmed) onDelete(item.id);
  }

  function handleBulkDelete() {
    const count = selectedIds.size;
    if (count === 0) return;
    const confirmed = window.confirm(
      `Supprimer ${count} dépense${count > 1 ? "s" : ""} sélectionnée${count > 1 ? "s" : ""} ?`
    );
    if (confirmed) {
      onBulkDelete([...selectedIds]);
      setSelectionMode(false);
      setSelectedIds(new Set());
    }
  }

  return (
    <div>
      <div style={styles.listToolbar}>
        {selectionMode && (
          <span style={styles.selectionCount}>
            {selectedIds.size} sélectionnée{selectedIds.size > 1 ? "s" : ""}
          </span>
        )}
        {selectionMode && (
          <button type="button" onClick={toggleSelectAll} style={styles.linkButton}>
            {selectedIds.size === expenses.length ? "Tout désélectionner" : "Tout sélectionner"}
          </button>
        )}
        {selectionMode && (
          <button
            type="button"
            onClick={handleBulkDelete}
            style={{
              ...styles.linkButtonDanger,
              ...(selectedIds.size === 0 ? styles.linkButtonDisabled : {}),
            }}
            disabled={selectedIds.size === 0}
          >
            Supprimer
          </button>
        )}
        <button type="button" onClick={toggleSelectionMode} style={styles.linkButton}>
          {selectionMode ? "Annuler" : "Sélectionner"}
        </button>
      </div>

      <div style={styles.list}>
        {groups.map((group) => (
          <div key={group.label}>
            <div style={styles.groupDivider}>{group.label}</div>
            {group.items.map((item) =>
              editingId === item.id ? (
                <ExpenseEditForm
                  key={item.id}
                  expense={item}
                  onCancel={() => setEditingId(null)}
                  onSave={(updates) => {
                    onUpdate(item.id, updates);
                    setEditingId(null);
                  }}
                />
              ) : (
                <div key={item.id} className="expense-row" style={styles.row}>
                  {selectionMode && (
                    <input
                      type="checkbox"
                      checked={selectedIds.has(item.id)}
                      onChange={() => toggleSelected(item.id)}
                      style={styles.rowCheckbox}
                      aria-label={`Sélectionner la dépense ${categoryById[item.category].label} de ${formatEuro(item.amount)}`}
                    />
                  )}
                  <div style={styles.categoryIcon} aria-hidden="true">
                    {categoryById[item.category].icon}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      selectionMode ? toggleSelected(item.id) : setEditingId(item.id)
                    }
                    style={styles.rowMainButton}
                    aria-label={`Modifier la dépense ${categoryById[item.category].label} de ${formatEuro(item.amount)}`}
                  >
                    <div style={styles.rowTop}>
                      <span style={styles.rowCategory}>{categoryById[item.category].label}</span>
                      {item.note && <span style={styles.rowNote}>· {item.note}</span>}
                    </div>
                  </button>
                  <div style={styles.rowAmount}>{formatEuro(item.amount)}</div>
                  {!selectionMode && (
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item)}
                      style={styles.deleteBtn}
                      aria-label={`Supprimer la dépense ${categoryById[item.category].label} de ${formatEuro(item.amount)}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
