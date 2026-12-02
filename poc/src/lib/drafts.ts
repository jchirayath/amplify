import type { RxDraft } from "./rx";
import type { Scan } from "./types";

// Unsaved prescriptions, one per patient, kept for this tab so that leaving the form
// (search, a nav link, Back, a reload) never loses typing.

const PREFIX = "amplify-rx-demo/draft/";

export interface SavedDraft { draft: RxDraft; scan: Scan | null }

export function loadDraft(patientId: string): SavedDraft | null {
  try {
    const raw = sessionStorage.getItem(PREFIX + patientId);
    return raw ? (JSON.parse(raw) as SavedDraft) : null;
  } catch { return null; }
}

export function saveDraft(patientId: string, d: SavedDraft) {
  try {
    sessionStorage.setItem(PREFIX + patientId, JSON.stringify(d));
  } catch {
    // Quota exceeded, most likely from a large photo: keep the typed values, drop the photo.
    try { sessionStorage.setItem(PREFIX + patientId, JSON.stringify({ ...d, scan: null })); } catch { /* storage unavailable */ }
  }
}

export function clearDraft(patientId: string) {
  try { sessionStorage.removeItem(PREFIX + patientId); } catch { /* storage unavailable */ }
}

export function clearAllDrafts() {
  try {
    for (const k of Object.keys(sessionStorage)) if (k.startsWith(PREFIX)) sessionStorage.removeItem(k);
  } catch { /* storage unavailable */ }
}
