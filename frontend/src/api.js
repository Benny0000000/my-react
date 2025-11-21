const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function fetchTransactions() {
  const res = await fetch(`${BASE}/api/transactions`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export async function createTransaction(payload) {
  const res = await fetch(`${BASE}/api/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to create');
  return res.json();
}

export async function deleteTransactionApi(id) {
  const res = await fetch(`${BASE}/api/transactions/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete');
  return res.json();
}
