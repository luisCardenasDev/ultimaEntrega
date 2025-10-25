import { getState, replaceState, subscribe } from "../state/stateManager.js";
import { fetchInvoices } from "./fetchInvoices.js";

const STORAGE_KEY = "app_state";

export async function loadFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (err) {
      console.error("Error al parsear localStorage:", err);
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  // Si no hay datos en localStorage, traer desde Supabase
  try {
    const invoices = await fetchInvoices();
    return {
      stateForm: { isOpen: false, isReadonly: false, currentData: {} },
      stateFilter: { field: null, values: {}, isReadonly: true },
      stateTable: { isOpen: true, isReadonly: false, data: invoices },
    };
  } catch (err) {
    console.error("Error al traer datos desde Supabase:", err);
    return {
      stateForm: { isOpen: false, isReadonly: false, currentData: {} },
      stateFilter: { field: null, values: {}, isReadonly: true },
      stateTable: { isOpen: true, isReadonly: false, data: [] },
    };
  }
}

export function saveToStorage() {
  try {
    const state = getState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Error al guardar localStorage:", err);
  }
}

export function resetStorage() {
  localStorage.removeItem(STORAGE_KEY);
  replaceState(loadFromStorage());
}

export async function initPersistence() {
  const stored = await loadFromStorage();
  if (stored) replaceState(stored);
  subscribe(saveToStorage);
}