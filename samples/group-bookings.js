// A booking with several cars is stored as one row per car sharing a booking code.
// Screens and invoices work on whole bookings, so rows are grouped by code first.

/**
 * @param {{ code: string, price: number, status: string }[]} rows
 * @returns {{ code: string, rows: object[], cars: number, total: number, cancelled: boolean }[]}
 */
export function groupByCode(rows) {
  const byCode = new Map();
  for (const row of rows) {
    const code = String(row.code || '').trim();
    if (!byCode.has(code)) byCode.set(code, []);
    byCode.get(code).push(row);
  }
  return [...byCode.entries()].map(([code, list]) => ({
    code,
    rows: list,
    cars: list.length,
    total: list.reduce((sum, r) => sum + (Number(r.price) || 0), 0),
    cancelled: list.every((r) => r.status === 'cancelled'),
  }));
}
