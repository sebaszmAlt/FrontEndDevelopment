import { useState } from "react";
import "../styles/CalculatorStyles.css";

function Calculator() {
  const [expression, setExpression] = useState("0");
  const [evaluated, setEvaluated] = useState(false);
  const [colorOne, setColorOne] = useState([0,0,0])
  const bttns = [
    { id: "seven", value: "7" },
    { id: "eight", value: "8" },
    { id: "nine", value: "9" },
    { id: "divide", value: "/" },
    { id: "four", value: "4" },
    { id: "five", value: "5" },
    { id: "six", value: "6" },
    { id: "multiply", value: "*" },
    { id: "one", value: "1" },
    { id: "two", value: "2" },
    { id: "three", value: "3" },
    { id: "subtract", value: "-" },
    { id: "secret", value: "" },
    { id: "zero", value: "0" },
    { id: "decimal", value: "." },
    { id: "add", value: "+" },
    { id: "clear", value: "AC" },
    { id: "equals", value: "=" },
  ];

  const isOperator = (char: string) => /[+\-*/]/.test(char);

  const handleClick = (val: string) => {
    if (val === "AC") {
      setExpression("0");
      setEvaluated(false);
      return;
    }

    if (val === "=") {
      try {
        const result = eval(expression);
        const final = parseFloat(result.toFixed(10)).toString();
        setExpression(final);
        setEvaluated(true);
      } catch {
        setExpression("Error");
      }
      return;
    }

    if (evaluated && !isOperator(val)) {
      setExpression(val === "." ? "0." : val);
      setEvaluated(false);
      return;
    }
    
    if (val == "") {
    const newColor= ([Math.floor(Math.random() * 255),Math.floor(Math.random() * 255),Math.floor(Math.random() * 255)])
    setColorOne(newColor);
      return;
    }

    if (isOperator(val)) {
      if (expression === "0" && val !== "-") return;

      const last = expression[expression.length - 1];
      const secondLast = expression[expression.length - 2];

      if (isOperator(last)) {
        if (val === "-" && last !== "-") {
          setExpression(expression + val);
        } else {
          let newExpr = expression;
          if (isOperator(secondLast)) {
            newExpr = expression.slice(0, -2) + val;
          } else {
            newExpr = expression.slice(0, -1) + val;
          }
          setExpression(newExpr);
        }
      } else {
        setExpression(expression + val);
      }

      return;
    }

    if (val === ".") {
      const parts = expression.split(/[\+\-\*\/]/);
      const current = parts[parts.length - 1];
      if (current.includes(".")) return;
      setExpression(expression + ".");
      return;
    }

    if (val === "0") {
      const parts = expression.split(/[\+\-\*\/]/);
      const current = parts[parts.length - 1];
      if (current === "0") return;
    }

    if (expression === "0") {
      setExpression(val);
    } else {
      setExpression(expression + val);
    }

    setEvaluated(false);
  };

  return (
    <div className="calculator" style={{ backgroundColor: `rgb(${colorOne})`}}>
      <div id="display" className="display">
        {expression}
      </div>
      <div className="buttons">
        {bttns.map((btn, i) => (
          <button key={i} id={btn.id} onClick={() => handleClick(btn.value)}>
            {btn.value}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
