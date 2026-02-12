import { useState } from "react";

const App = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operator) => {
    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    const a = Number(num1);
    const b = Number(num2);

    switch (operator) {
      case "+":
        setResult(a + b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "/":
        setResult(b !== 0 ? a / b : "Cannot divide by zero");
        break;
      default:
        break;
    }
  };

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>React Calculator</h2>

        <input
          type="number"
          placeholder="Enter the first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Enter the second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <br />
        <br />

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => calculate("+")}>+</button>
          <button onClick={() => calculate("-")}>-</button>
          <button onClick={() => calculate("*")}>*</button>
          <button onClick={() => calculate("/")}>/</button>
        </div>
      </div>

      <br />
      <br />

      <div style={{ padding: "20px" }}>
        <h3>Result: {result}</h3>
      </div>
    </>
  );
};

export default App;
