import React, { useState } from "react";

const TransactionForm = ({ type, addTransaction }) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) { alert("Tafadhali weka kiasi sahihi."); return; }
    if (!description) { alert("Tafadhali weka maelezo."); return; }
    if (type === "expense" && !category) { alert("Tafadhali chagua aina ya matumizi."); return; }

    const transaction = {
      type,
      amount: parseFloat(amount),
      description,
      category: type === "expense" ? category : "",
      date
    };

    addTransaction(transaction);
    setAmount(""); setDescription(""); setCategory(""); setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{type === "income" ? "Ongeza Mapato" : "Andika Matumizi"}</h2>
      <div className="form-group">
        <label>Kiasi (TSh)</label>
        <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} min="1" required />
      </div>
      <div className="form-group">
        <label>{type==="income"?"Chanzo cha Mapato":"Maelezo"}</label>
        <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} required />
      </div>
      {type==="expense" && (
        <div className="form-group">
          <label>Aina ya Matumizi</label>
          <select value={category} onChange={(e)=>setCategory(e.target.value)} required>
            <option value="">Chagua aina ya matumizi</option>
            <option value="chakula">Chakula</option>
            <option value="malipo">Malipo</option>
            <option value="usafiri">Usafiri</option>
            <option value="matibabu">Matibabu</option>
            <option value="mazingira">Ada</option>
            <option value="burudani">Burudani</option>
            <option value="nyingine">Nyingine</option>
          </select>
        </div>
      )}
      <div className="form-group">
        <label>Tarehe</label>
        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} required />
      </div>
      <button type="submit" className={type==="income"?"btn-income":"btn-expense"}>
        {type==="income"?"Ongeza Mapato":"Andika Matumizi"}
      </button>
    </form>
  );
};

export default TransactionForm;
