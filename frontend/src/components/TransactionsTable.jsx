import React from 'react';

function formatCurrency(amount){ return parseFloat(amount || 0).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,","); }

export default function TransactionsTable({ transactions = [], onDelete, loading }) {
  if (loading) return <p>Inapakia...</p>;

  if (!transactions || transactions.length === 0) {
    return <table id="transaction-table"><thead><tr><th>Tarehe</th><th>Maelezo</th><th>Aina</th><th>Kiasi (TSh)</th><th>Clear</th></tr></thead>
      <tbody><tr><td colSpan="5" style={{textAlign:'center'}}>Hakuna shughuli zilizoingizwa bado.</td></tr></tbody></table>;
  }

  const sorted = [...transactions].sort((a,b)=> new Date(b.date) - new Date(a.date));

  return (
    <table id="transaction-table">
      <thead>
        <tr>
          <th>Tarehe</th>
          <th>Maelezo</th>
          <th>Aina</th>
          <th>Kiasi (TSh)</th>
          <th>Clear</th>
        </tr>
      </thead>
      <tbody id="transaction-list">
        {sorted.map(t=> (
          <tr key={t.id} className={t.type==='income' ? 'income-row' : 'expense-row'}>
            <td>{new Date(t.date).toLocaleDateString('sw-TZ')}</td>
            <td>{t.description || '-'}</td>
            <td>{t.category || (t.type==='income' ? 'Mapato' : 'Matumizi')}</td>
            <td style={{color: t.type==='income' ? '#2ecc71' : '#e74c3c', fontWeight:'bold'}}>
              {t.type === 'income' ? '+' : '-'} TSh {formatCurrency(t.amount)}
            </td>
            <td><button className="delete-btn" onClick={()=>onDelete(t.id)}>Futa</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
