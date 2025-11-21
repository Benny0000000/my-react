import React, { useState, useEffect } from 'react';

export default function ExpenseForm({ onCreate }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  useEffect(()=> {
    setDate(new Date().toISOString().split('T')[0]);
  }, []);

  function submit(e){
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return alert('Tafadhali weka kiasi sahihi cha matumizi.');
    if (!category) return alert('Tafadhali chagua aina ya matumizi.');
    onCreate({ amount: amt, category, description, date });
    setAmount(''); setCategory(''); setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
  }

  return (
    <form id="expense-form" onSubmit={submit}>
      <h2>Andika kiasi cha Matumizi yako</h2>
      <div className="form-group">
        <label htmlFor="expense-amount">Kiasi (TSh)</label>
        <input type="number" id="expense-amount" required min="1" value={amount} onChange={e=>setAmount(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="expense-category">Aina ya Matumizi</label>
        <select id="expense-category" required value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">Chagua aina ya matumizi uliyoyafanya</option>
          <option value="chakula">Chakula</option>
          <option value="malipo">Malipo</option>
          <option value="usafiri">Usafiri</option>
          <option value="matibabu">Matibabu</option>
          <option value="mazingira">Ada</option>
          <option value="burudani">Burudani</option>
          <option value="nyingine">Nyingine</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="expense-description">Maelezo</label>
        <input type="text" id="expense-description" required placeholder="Andika maelezo ya matumizi ya hela yako" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="expense-date">Tarehe</label>
        <input type="date" id="expense-date" required value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <button type="submit" className="btn-expense">Andika Matumizi yako</button>
    </form>
  );
}
