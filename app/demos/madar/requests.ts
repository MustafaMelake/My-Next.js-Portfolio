/**
 * Booking requests made on the demo site. Madar has no server, so a request
 * is kept in this browser only (localStorage) and shows in the tutor
 * dashboard opened in the same browser. On a real site it would be saved on
 * the server and reach the tutor's inbox and dashboard on every device.
 */
export type BookingRequest = { id: string; name: string; email: string; group: string; note: string; at: number };

const KEY = "madar-demo-requests";

export function loadRequests(): BookingRequest[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as BookingRequest[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveRequest(r: Omit<BookingRequest, "id" | "at">) {
  try {
    const list = [{ ...r, id: `r-${Date.now()}`, at: Date.now() }, ...loadRequests()].slice(0, 10);
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Private mode or storage full: the confirmation still shows.
  }
}
