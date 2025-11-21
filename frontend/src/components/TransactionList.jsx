import React from "react";

function TransactionsList({ transactions }) {
  return (
    <div className="transactions-list">
      <h2>Transactions</h2>
      {transactions.length === 0 ? <p>No transactions yet.</p> :
        <ul>
          {transactions.map((t, i) => (
            <li key={i}>
              <span>{t.date}</span> - <span>{t.description}</span> - <span>{t.category}</span> - <span>${t.amount}</span>
            </li>
          ))}
        </ul>
      }
    </div>
  );
}

export default TransactionsList;
