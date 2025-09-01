import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const clearInput = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      const resultString = String(result);
      setDisplayValue(resultString);
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const handleEquals = () => {
      const inputValue = parseFloat(displayValue);
      if (operator && firstOperand !== null) {
        const result = calculate(firstOperand, inputValue, operator);
        const resultString = String(result);
        setDisplayValue(resultString);
        setFirstOperand(result); // Allow chaining operations
        setOperator(null);
        setWaitingForSecondOperand(false); // Result is displayed, can start new number
      }
  };

  const calculate = (first: number, second: number, op: string): number => {
    switch (op) {
      case '+':
        return first + second;
      case '-':
        return first - second;
      case '*':
        return first * second;
      case '/':
        return first / second;
      default:
        return second;
    }
  };

  const toggleSign = () => {
      setDisplayValue(String(parseFloat(displayValue) * -1));
  };

  const inputPercent = () => {
      setDisplayValue(String(parseFloat(displayValue) / 100));
  };


  return (
    <div className="calculator">
      <div className="display" role="log" aria-live="polite">{displayValue}</div>
      <div className="keypad">
        <button className="btn special" onClick={clearInput} aria-label="Clear">AC</button>
        <button className="btn special" onClick={toggleSign} aria-label="Toggle Sign">+/-</button>
        <button className="btn special" onClick={inputPercent} aria-label="Percent">%</button>
        <button className="btn operator" onClick={() => performOperation('/')} aria-label="Divide">÷</button>
        <button className="btn" onClick={() => inputDigit('7')}>7</button>
        <button className="btn" onClick={() => inputDigit('8')}>8</button>
        <button className="btn" onClick={() => inputDigit('9')}>9</button>
        <button className="btn operator" onClick={() => performOperation('*')} aria-label="Multiply">×</button>
        <button className="btn" onClick={() => inputDigit('4')}>4</button>
        <button className="btn" onClick={() => inputDigit('5')}>5</button>
        <button className="btn" onClick={() => inputDigit('6')}>6</button>
        <button className="btn operator" onClick={() => performOperation('-')} aria-label="Subtract">−</button>
        <button className="btn" onClick={() => inputDigit('1')}>1</button>
        <button className="btn" onClick={() => inputDigit('2')}>2</button>
        <button className="btn" onClick={() => inputDigit('3')}>3</button>
        <button className="btn operator" onClick={() => performOperation('+')} aria-label="Add">+</button>
        <button className="btn zero" onClick={() => inputDigit('0')}>0</button>
        <button className="btn" onClick={inputDecimal} aria-label="Decimal">.</button>
        <button className="btn operator" onClick={handleEquals} aria-label="Equals">=</button>
      </div>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<Calculator />);
