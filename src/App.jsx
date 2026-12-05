
import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearDisplay = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      if (!/^[0-9+\-*/.() ]+$/.test(input)) {
        setInput("Error");
        return;
      }

      const result = Function('"use strict"; return (' + input + ')')();

      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h2>Simple Calculator</h2>

        <input
          type="text"
          value={input}
          readOnly
          placeholder="0"
          className="display"
        />

        <button className="clear" onClick={clearDisplay}>
          AC
        </button>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() =>
                btn === "=" ? calculate() : handleClick(btn)
              }
              className={
                ["+", "-", "*", "/", "="].includes(btn)
                  ? "operator"
                  : ""
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
