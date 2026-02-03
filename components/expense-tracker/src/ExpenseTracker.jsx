import React, { useCallback, useMemo, useState } from "react";

let uuid = 1;

const ExpenseTracker = () => {
  const [isFormOpen, setFormOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [transactions, setTransactions] = useState([]);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "income",
  });

  /* ------------------ Derived State ------------------ */

  const filteredTransactions = useMemo(() => {
    if (!searchValue) return transactions;
    return transactions.filter((t) =>
      t.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [transactions, searchValue]);

  const calculatedValues = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      const amount = Number(t.amount);
      if (t.type === "expense") expense += amount;
      else income += amount;
    });

    return {
      Income: income,
      Expense: expense,
      Balance: income - expense,
    };
  }, [transactions]);

  /* ------------------ Handlers ------------------ */

  const toggleForm = useCallback(() => {
    setFormOpen((prev) => !prev);
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleAddTransaction = useCallback(() => {
    if (!form.title || !form.amount) return;

    setTransactions((prev) => [
      ...prev,
      {
        id: uuid++,
        title: form.title,
        amount: Number(form.amount),
        type: form.type,
      },
    ]);

    setForm({ title: "", amount: "", type: "income" });
    setFormOpen(false);
  }, [form]);

  const handleDelete = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ------------------ UI ------------------ */

  return (
    <div className="tracker-container">
      <h2>Expense Tracker</h2>

      <div className="header-container">
        <h3 data-testid="balance-amount">
          Balance: ₹{calculatedValues.Balance}
        </h3>

        <button data-testid="toggle-form-button" onClick={toggleForm}>
          {isFormOpen ? "Close Form" : "Open Form"}
        </button>
      </div>

      {isFormOpen && (
        <div className="form">
          <input
            name="title"
            value={form.title}
            placeholder="Title"
            onChange={handleInputChange}
            data-testid="title-input"
          />

          <input
            name="amount"
            type="number"
            value={form.amount}
            placeholder="Amount"
            onChange={handleInputChange}
            data-testid="amount-input"
          />

          <select
            name="type"
            value={form.type}
            onChange={handleInputChange}
            data-testid="type-select"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <button data-testid="add-button" onClick={handleAddTransaction}>
            Add Transaction
          </button>
        </div>
      )}

      <div className="summary">
        <div data-testid="income-amount">
          Income: ₹{calculatedValues.Income}
        </div>
        <div data-testid="expenses-amount">
          Expense: ₹{calculatedValues.Expense}
        </div>
      </div>

      <input
        className="search"
        placeholder="Search..."
        data-testid="search-input"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <ul className="transactions">
        {filteredTransactions.length > 0 ? <>{
          filteredTransactions.map((t) => (
            <li key={t.id} className={t.type}>
              <p>
                {t.title}: ₹{t.amount}
              </p>
              <button data-testid="delete-button" onClick={() => handleDelete(t.id)}>Delete</button>
            </li>
          ))
        }</> : <>{
          <p className='no-transactions'>No transactions found</p>
        }</>}
      </ul>
    </div>
  );
};

export default ExpenseTracker;
