import { categoryById } from "../data/categories.js";

const DELIMITER = ";";

function isValidIsoDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function escapeCsvField(value) {
  const str = String(value ?? "");
  if (str.includes(DELIMITER) || str.includes('"') || str.includes("\n") || str.includes("\r")) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

export function expensesToCsv(expenses) {
  const lines = [["id", "date", "categorie", "montant", "note"].join(DELIMITER)];
  for (const e of expenses) {
    const row = [e.id, e.spent_at, e.category, String(e.amount), e.note || ""];
    lines.push(row.map(escapeCsvField).join(DELIMITER));
  }
  return "﻿" + lines.join("\r\n");
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  let i = 0;

  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);

  while (i < text.length) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i++;
        continue;
      }
      field += char;
      i++;
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      i++;
      continue;
    }
    if (char === DELIMITER) {
      row.push(field);
      field = "";
      i++;
      continue;
    }
    if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i++;
      continue;
    }
    field += char;
    i++;
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ""));
}

export function csvToExpenses(text) {
  const rows = parseCsvRows(text);
  if (rows.length === 0) return { expenses: [], errors: [] };

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const col = {
    id: header.indexOf("id"),
    date: header.indexOf("date"),
    categorie: header.indexOf("categorie"),
    montant: header.indexOf("montant"),
    note: header.indexOf("note"),
  };

  const expenses = [];
  const errors = [];

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    const id = col.id >= 0 ? (cols[col.id] || "").trim() : "";
    const dateStr = (cols[col.date] || "").trim();
    const categoryRaw = (cols[col.categorie] || "").trim().toLowerCase();
    const amount = parseFloat((cols[col.montant] || "").trim().replace(",", "."));
    const note = (cols[col.note] || "").trim();

    const validDate = isValidIsoDate(dateStr);
    const validCategory = Boolean(categoryById[categoryRaw]);

    if (!validDate || !validCategory || isNaN(amount) || amount <= 0) {
      errors.push({
        line: r + 1,
        reason: !validDate ? "date invalide" : !validCategory ? "catégorie inconnue" : "montant invalide",
      });
      continue;
    }

    expenses.push({ id: id || undefined, amount, category: categoryRaw, note, spent_at: dateStr });
  }

  return { expenses, errors };
}
