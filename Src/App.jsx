import { useState } from 'react';

export default function App() {
  const [message, setMessage] = useState('Welcome to LoanTrack');

  return (
    <div className="app">
      <header className="header">
        <h1>LoanTrack</h1>
        <p>Personal Loan Management System</p>
      </header>

      <main className="container">
        <div className="welcome">
          <h2>{message}</h2>
          <p>Manage customers, loans and payments in one place.</p>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Total Customers</h3>
            <strong>0</strong>
          </div>

          <div className="card">
            <h3>Total Loans</h3>
            <strong>0</strong>
          </div>

          <div className="card">
            <h3>Total Collections</h3>
            <strong>₹0</strong>
          </div>

          <div className="card">
            <h3>Outstanding Balance</h3>
            <strong>₹0</strong>
          </div>
        </div>

        <div className="panel">
          <h2>Quick Actions</h2>

          <button onClick={() => setMessage('Add Customer')}>
            + Add Customer
          </button>

          <button onClick={() => setMessage('New Loan')}>
            + New Loan
          </button>

          <button onClick={() => setMessage('Collect Payment')}>
            + Collect Payment
          </button>

          <button onClick={() => setMessage('Reports')}>
            View Reports
          </button>
        </div>
      </main>
    </div>
  );
}
