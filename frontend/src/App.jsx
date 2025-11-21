import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import IncomeForm from './components/IncomeForm';
import ExpenseForm from './components/ExpenseForm';
import TransactionsTable from './components/TransactionsTable';
import ExpenseAnalysis from './components/ExpenseAnalysis';
import { fetchTransactions, createTransaction, deleteTransactionApi } from './api';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  // load from server, fallback to localStorage if server down
  async function load() {
    setLoading(true);
    try {
      const data = await fetchTransactions();
      setTransactions(data);
      localStorage.setItem('transactions_backup', JSON.stringify(data));
    } catch (e) {
      // fallback
      const backup = JSON.parse(localStorage.getItem('transactions_backup') || '[]');
      setTransactions(backup);
      setMessage({ text: 'Server haipatikani — kutumia backup ya localStorage', type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); const today = new Date().toISOString().split('T')[0]; document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today); }, []);

  function showMessage(text, type = 'success') {
    setMessage({ text, type });
    setTimeout(()=>setMessage(null), 5000);
  }

  async function addTransaction(tx) {
    try {
      const created = await createTransaction(tx);
      setTransactions(prev => [created, ...prev]);
      localStorage.setItem('transactions_backup', JSON.stringify([created, ...transactions]));
      showMessage(tx.type === 'income' ? 'Kiasi cha mapato kimeongezwa.' : 'Matumizi yamerekodiwa.', 'success');
    } catch (e) {
      // if server fails, push to local backup with temporary id
      const temp = { ...tx, id: 'tmp-' + Date.now() };
      setTransactions(prev => [temp, ...prev]);
      const backup = [temp, ...JSON.parse(localStorage.getItem('transactions_backup') || '[]')];
      localStorage.setItem('transactions_backup', JSON.stringify(backup));
      showMessage('Server haipatikani — shughuli imesajiliwa localmente.', 'error');
    }
  }

  async function removeTransaction(id) {
    try {
      await deleteTransactionApi(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
      localStorage.setItem('transactions_backup', JSON.stringify(transactions.filter(t => t.id !== id)));
      showMessage('Shughuli imeondolewa.', 'success');
    } catch (e) {
      // if server fails and id is temp, just remove locally
      setTransactions(prev => prev.filter(t => t.id !== id));
      localStorage.setItem('transactions_backup', JSON.stringify(transactions.filter(t => t.id !== id)));
      showMessage('Shughuli imeondolewa (local backup).', 'success');
    }
  }

  return (
    <div className="container">
      <Header />
      {message && <div id="message" className={`message ${message.type}`}>{message.text}</div>}
      <Dashboard transactions={transactions} />
      <div className="form-section">
        <IncomeForm onCreate={(payload)=>addTransaction({...payload, type:'income'})} />
        <ExpenseForm onCreate={(payload)=>addTransaction({...payload, type:'expense'})} />
      </div>
      <div className="card">
        <h2>Historia ya Fedha yako jinsi ilivyotumika</h2>
        <TransactionsTable transactions={transactions} onDelete={removeTransaction} loading={loading} />
      </div>
      <ExpenseAnalysis transactions={transactions} />
    </div>
  );
}
