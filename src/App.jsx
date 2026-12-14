
import { useState } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('Income')

  const income = transactions
    .filter(item => item.type === 'Income')
    .reduce((total, item) => total + item.amount, 0)

  const expense = transactions
    .filter(item => item.type === 'Expense')
    .reduce((total, item) => total + item.amount, 0)

  const balance = income - expense

  function addTransaction(e) {
    e.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter valid details')
      return
    }

    const newTransaction = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      type: type
    }

    setTransactions([...transactions, newTransaction])
    setTitle('')
    setAmount('')
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter(item => item.id !== id))
  }

  return (
    <div className="app">
      <header>
        <h1>Expense Tracker</h1>
        <p>Manage your income and expenses easily</p>
      </header>

      <main>
        <section className="balance">
          <h3>Available Balance</h3>
          <h2>₹{balance.toFixed(2)}</h2>
        </section>

        <section className="summary">
          <div className="income">
            <h3>Total Income</h3>
            <h2>₹{income.toFixed(2)}</h2>
          </div>

          <div className="expense">
            <h3>Total Expense</h3>
            <h2>₹{expense.toFixed(2)}</h2>
          </div>
        </section>

        <section className="form-section">
          <h2>Add Transaction</h2>

          <form onSubmit={addTransaction}>
            <input
              type="text"
              placeholder="Enter description"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />

            <select
              value={type}
              onChange={e => setType(e.target.value)}
            >
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            <button type="submit">Add Transaction</button>
          </form>
        </section>

        <section className="history">
          <h2>Transaction History</h2>

          {transactions.length === 0 ? (
            <p>No transactions added yet.</p>
          ) : (
            transactions.map(item => (
              <div className="transaction" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.type}</p>
                </div>

                <span className={item.type.toLowerCase()}>
                  {item.type === 'Income' ? '+' : '-'}₹
                  {item.amount.toFixed(2)}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
