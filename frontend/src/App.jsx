import { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("+");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const calculate = async () => {
    try {
      setError(null);

      // Call your Spring Boot API
      const response = await fetch(
        `http://localhost:8080/api/calculate?a=${a}&b=${b}&op=${encodeURIComponent(op)}`
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();
      setResult(data);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Calculator</h1>

      {/* Number A */}
      <input
        type="number"
        placeholder="Enter A"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />

      {/* Operator */}
      <select value={op} onChange={(e) => setOp(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>

      {/* Number B */}
      <input
        type="number"
        placeholder="Enter B"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />

      {/* Calculate Button */}
      <button onClick={calculate}>Calculate</button>

      {/* Result */}
      {result !== null && <h2>Result: {result}</h2>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;