
import { useState } from "react";
import "./styleAct.css";

export default function App() {
  const [balance, setBalance] = useState(500);
  const [amount, setAmount] = useState("");
  const [action, setAction] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const value = Number(amount);

    if (value <= 0) {
      alert("Enter a valid amount");
      return;
    }

    if (action === "withdraw") {
      if (value > balance) {
        alert("Insufficient balance");
        return;
      }
      setBalance(balance - value);
    }

    if (action === "deposit") {
      setBalance(balance + value);
    }

    setAmount("");
  }

  return (
    <div className="atm">
      <h2>Account Balance $ {balance}</h2>
      <p>Select an action below to continue</p>

      <select
        value={action}
        onChange={(e) => setAction(e.target.value)}
      >
        <option value="">-- Select Action --</option>
        <option value="deposit">Deposit</option>
        <option value="withdraw">Cash Back</option>
      </select>

      {action && (
        <form onSubmit={handleSubmit}>
          <label>
            {action === "deposit" ? "Deposit Amount" : "Withdraw Amount"}
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button type="submit">
            {action === "deposit" ? "Deposit" : "Withdraw"}
          </button>
        </form>
      )}
    </div>
  );
}