import React, { useEffect } from 'react';

function formatCurrency(amount){ return parseFloat(amount || 0).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,","); }

export default function ExpenseAnalysis({ transactions = [] }) {
  useEffect(()=> {
    const expenses = transactions.filter(t=>t.type==='expense');
    const el = document.getElementById('expense-analysis');
    if (!el) return;
    if (expenses.length === 0) {
      el.innerHTML = '<p>Hakuna matumizi yaliyowekwa bado.</p>';
      return;
    }
    const totalExpenses = expenses.reduce((sum,t)=>sum+Number(t.amount),0);
    const byCat = {};
    expenses.forEach(e=> { const c = e.category || 'Nyingine'; byCat[c] = (byCat[c] || 0) + Number(e.amount); });
    let html = `<p>Jumla ya matumizi: <strong>TSh ${formatCurrency(totalExpenses)}</strong></p><p>Matumizi kwa kila aina:</p><ul style="list-style:none; padding:0;">`;
    for (const c in byCat) {
      const amt = byCat[c];
      const pct = ((amt / totalExpenses) * 100).toFixed(1);
      html += `<li style="margin-bottom:8px; padding:5px; background:#f8f9fa; border-radius:5px;"><strong>${c}</strong>: TSh ${formatCurrency(amt)} (${pct}%)</li>`;
    }
    html += '</ul>';
    el.innerHTML = html;
  }, [transactions]);

  return null; // DOM updated inside effect to keep original markup identical
}
