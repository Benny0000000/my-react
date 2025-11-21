import React from 'react';

function formatCurrency(amount){ return parseFloat(amount || 0).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,","); }

export default function Dashboard({ transactions = [] }) {
  const total = transactions.reduce((acc, t) => acc + (t.type === 'income' ? Number(t.amount) : -Number(t.amount)), 0);
  const income = transactions.filter(t=>t.type==='income').reduce((acc,t)=>acc+Number(t.amount),0);
  const expense = transactions.filter(t=>t.type==='expense').reduce((acc,t)=>acc+Number(t.amount),0);

  return (
    <div className="dashboard">
      <div className="card balance-card">
        <h2>Salio Lako</h2>
        <div className="balance-amount" id="balance" style={{color: total < 0 ? '#ffdddd' : 'white'}}>
          TSh {formatCurrency(total)}
        </div>
        <div className="income-expense">
          <div className="income">
            <h3>Mapato</h3>
            <div className="income-amount" id="total-income">TSh {formatCurrency(income)}</div>
          </div>
          <div className="expense">
            <h3>Matumizi</h3>
            <div className="expense-amount" id="total-expense">TSh {formatCurrency(expense)}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Uchambuzi wa Matumizi</h2>
        <div id="expense-analysis">
          <p>Hakuna data ya kutosha kwa uchambuzi bado.</p>
        </div>
      </div>
    </div>
  );
}
