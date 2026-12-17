
import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(5);
  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const months = Number(loanTenure) * 12;

    if (principal <= 0 || months <= 0 || interestRate < 0) {
      alert("Please enter valid loan details.");
      return;
    }

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * power) / (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      totalPayment,
      totalInterest,
    });
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="app">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Calculate your monthly loan repayment easily
        </p>

        <div className="input-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            value={loanAmount}
            min="1"
            onChange={(e) => setLoanAmount(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Interest Rate (% per year)</label>
          <input
            type="number"
            value={interestRate}
            min="0"
            step="0.1"
            onChange={(e) => setInterestRate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            value={loanTenure}
            min="1"
            onChange={(e) => setLoanTenure(e.target.value)}
          />
        </div>

        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {result && (
          <div className="result">
            <h2>Your Loan Details</h2>

            <div className="result-item highlight">
              <span>Monthly EMI</span>
              <strong>{formatCurrency(result.emi)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatCurrency(result.totalInterest)}</strong>
            </div>

            <div className="result-item">
              <span>Total Payment</span>
              <strong>{formatCurrency(result.totalPayment)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
