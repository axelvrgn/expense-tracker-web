import { useRef, useState } from "react";
import { csvToExpenses, expensesToCsv } from "../utils/csv.js";
import { todayIso } from "../utils/format.js";
import { styles } from "../styles/tokens.js";

export default function DataTransfer({ expenses, onImport }) {
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState("");

  function handleExport() {
    const csv = expensesToCsv(expenses);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `depenses-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const { expenses: parsed, errors } = csvToExpenses(String(reader.result));
      const { imported, duplicates } = parsed.length > 0 ? onImport(parsed) : { imported: 0, duplicates: 0 };

      const parts = [];
      if (imported > 0) {
        parts.push(`${imported} dépense${imported > 1 ? "s" : ""} importée${imported > 1 ? "s" : ""}`);
      }
      if (duplicates > 0) {
        parts.push(`${duplicates} déjà présente${duplicates > 1 ? "s" : ""} (ignorée${duplicates > 1 ? "s" : ""})`);
      }
      if (errors.length > 0) {
        parts.push(`${errors.length} ligne${errors.length > 1 ? "s" : ""} invalide${errors.length > 1 ? "s" : ""}`);
      }
      setMessage(parts.length > 0 ? parts.join(" · ") : "Aucune donnée valide trouvée dans le fichier.");
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  }

  return (
    <div style={styles.dataTransfer}>
      <button type="button" onClick={handleExport} style={styles.linkButton}>
        Exporter en CSV
      </button>
      <span style={styles.dataTransferSep}>·</span>
      <button type="button" onClick={() => fileInputRef.current?.click()} style={styles.linkButton}>
        Importer un CSV
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      {message && <div style={styles.dataTransferMessage}>{message}</div>}
    </div>
  );
}
