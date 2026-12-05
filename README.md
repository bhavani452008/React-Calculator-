# Ex04 Simple Calculator - React Project
## Name : Bhavani A
## Reg No : 212225240025

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

## App.jsx
```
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
```

## App.css

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  width: 320px;
  padding: 25px;
  background: #222;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.4);
}

h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  width: 100%;
  height: 60px;
  margin-bottom: 15px;
  padding: 10px;
  font-size: 25px;
  text-align: right;
  border: none;
  border-radius: 8px;
  background: #eee;
}

.clear {
  width: 100%;
  height: 45px;
  margin-bottom: 10px;
  background: #e74c3c;
  color: white;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 55px;
  font-size: 22px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #444;
  color: white;
  transition: 0.2s;
}

.buttons button:hover {
  background: #666;
}

.buttons .operator {
  background: #ff9500;
  color: white;
}

.buttons .operator:hover {
  background: #e08500;
}
```

## main.jsx

```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## OUTPUT

<img width="414" height="575" alt="image" src="https://github.com/user-attachments/assets/9d5e6575-1994-4386-a840-395ced48c678" />



## RESULT
The program for developing a simple calculator in React.js is executed successfully.
