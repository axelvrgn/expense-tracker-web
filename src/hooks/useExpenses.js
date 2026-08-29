import { useEffect, useState } from "react";
import { todayIso } from "../utils/format.js";

const STORAGE_KEY = "expense-tracker:expenses:v1";

function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Impossible de lire les dépenses depuis localStorage :", err);
    return [];
  }
}

function saveExpenses(expenses) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (err) {
    console.error("Impossible d'enregistrer les dépenses dans localStorage :", err);
  }
}

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useExpenses() {
  const [expenses, setExpenses] = useState(loadExpenses);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  function addExpense({ amount, category, note }) {
    const newExpense = {
      id: generateId(),
      amount,
      category,
      note: note?.trim() || "",
      spent_at: todayIso(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function deleteExpenses(ids) {
    const idSet = new Set(ids);
    setExpenses((prev) => prev.filter((e) => !idSet.has(e.id)));
  }

  function updateExpense(id, { amount, category, note, spent_at }) {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, amount, category, note: note?.trim() || "", spent_at } : e
      )
    );
  }

  function importExpenses(newExpenses) {
    const existingIds = new Set(expenses.map((e) => e.id));
    const toAdd = [];
    let duplicates = 0;

    for (const e of newExpenses) {
      if (e.id && existingIds.has(e.id)) {
        duplicates++;
        continue;
      }
      const id = e.id || generateId();
      existingIds.add(id);
      toAdd.push({ ...e, id });
    }

    if (toAdd.length > 0) {
      setExpenses((prev) => [...toAdd, ...prev]);
    }

    return { imported: toAdd.length, duplicates };
  }

  return { expenses, addExpense, deleteExpense, deleteExpenses, updateExpense, importExpenses };
}
