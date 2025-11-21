import React, { useState, useEffect } from 'react';

export default function IncomeForm({ onCreate }) {
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');
  const [date, setDate] = useState('');

  useEffect(()=> {
    setDate(new Date().toISOString().split('T')[0]);
  }, []);

  function submit(e){
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return alert('Tafadhali weka kiasi sahihi');
    onCreate({ amount: amt, description: source, date });
    setAmount(''); setSource('');
    setDate(new Date().toISOString().split('T')[0]);
  }

  return (
    <form id="income-form" onSubmit={submit}>
      <h2>Ingiza kiasi cha Mapato yako</h2>
      <div className="form-group">
        <label htmlFor="income-amount">Kiasi (TSh)</label>
        <input type="number" id="income-amount" required min="1" value={amount} onChange={e=>setAmount(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="income-source">Chanzo cha mapato yako</label>
        <input type="text" id="income-source" required placeholder="Ingiza chanzo cha mapato yako" value={source} onChange={e=>setSource(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="income-date">Tarehe ulio ongeza hela</label>
        <input type="date" id="income-date" required value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <button type="submit" className="btn-income">Ongeza Mapato yako</button>
    </form>
  );
}
