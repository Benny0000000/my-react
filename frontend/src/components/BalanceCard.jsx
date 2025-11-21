import React from "react";

export default function BalanceCard({ balance, totalIncome, totalExpense }) {
  return (
    <div className="card balance-card">
      <h2>Salio Lako</h2>
      <div className="balance-amount">TSh {balance.toLocaleString()}</div>
      <div className="income-expense">
        <div className="income">
          <h3>Mapato</h3>
          <div className="income-amount">TSh {totalIncome.toLocaleString()}</div>
        </div>
        <div className="expense">
          <h3>Matumizi</h3>
          <div className="expense-amount">TSh {totalExpense.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
