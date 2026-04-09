import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };
  

  const handleOperator = (op) => {
    const value = parseFloat(display);
    
    if (equation) {
      const result = calculate();
      setEquation(result + ' ' + op);
      setDisplay(String(result));
    } else {
      setEquation(value + ' ' + op);
    }
    setWaitingForOperand(true);
  };

  const calculate = () => {
    const parts = equation.split(' ');
    const left = parseFloat(parts[0]);
    const operator = parts[1];
    const right = parseFloat(display);

    switch (operator) {
      case '+': return left + right;
      case '−': return left - right;
      case '×': return left * right;
      case '÷': return right !== 0 ? left / right : 'Error';
      default: return right;
    }
  };

  const handleEquals = () => {
    if (!equation) return;
    const result = calculate();
    setDisplay(String(result));
    setEquation('');
    setWaitingForOperand(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setWaitingForOperand(false);
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  return (
    <div className="calculator-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Work+Sans:wght@300;400;500&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .calculator-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Work Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .calculator-wrapper::before {
          content: '';
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(233, 196, 106, 0.15) 0%, transparent 70%);
          top: -200px;
          right: -200px;
          border-radius: 50%;
          animation: float 8s ease-in-out infinite;
        }

        .calculator-wrapper::after {
          content: '';
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(244, 162, 97, 0.1) 0%, transparent 70%);
          bottom: -150px;
          left: -150px;
          border-radius: 50%;
          animation: float 6s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(30px, 30px) rotate(5deg); }
        }

        .calculator {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 32px;
          width: 100%;
          max-width: 380px;
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          position: relative;
          z-index: 1;
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .display-container {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 16px;
          padding: 24px 20px;
          margin-bottom: 24px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          min-height: 100px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          animation: fadeIn 0.8s ease-out 0.2s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .equation {
          font-family: 'Work Sans', sans-serif;
          font-size: 16px;
          color: rgba(233, 196, 106, 0.6);
          margin-bottom: 8px;
          min-height: 20px;
          font-weight: 300;
          letter-spacing: 0.5px;
        }

        .display {
          font-family: 'Playfair Display', serif;
          font-size: 48px;
          color: #e9c46a;
          text-align: right;
          font-weight: 400;
          letter-spacing: -1px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .buttons {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          animation: fadeIn 0.8s ease-out 0.4s both;
        }

        .btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 24px;
          font-size: 20px;
          font-family: 'Work Sans', sans-serif;
          font-weight: 400;
          color: #e9ecef;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
          letter-spacing: 0.5px;
        }

        .btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          transform: translate(-50%, -50%);
          transition: width 0.4s, height 0.4s;
        }

        .btn:hover::before {
          width: 200px;
          height: 200px;
        }

        .btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .btn:active {
          transform: translateY(0);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        .btn span {
          position: relative;
          z-index: 1;
        }

        .btn-operator {
          background: rgba(233, 196, 106, 0.15);
          border-color: rgba(233, 196, 106, 0.3);
          color: #e9c46a;
          font-weight: 500;
        }

        .btn-operator:hover {
          background: rgba(233, 196, 106, 0.25);
          border-color: rgba(233, 196, 106, 0.5);
        }

        .btn-equals {
          background: linear-gradient(135deg, #e9c46a 0%, #f4a261 100%);
          border-color: rgba(233, 196, 106, 0.3);
          color: #1a1a2e;
          font-weight: 500;
          grid-column: span 2;
        }

        .btn-equals:hover {
          background: linear-gradient(135deg, #f0d084 0%, #f5b17a 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(233, 196, 106, 0.4);
        }

        .btn-clear {
          background: rgba(244, 162, 97, 0.15);
          border-color: rgba(244, 162, 97, 0.3);
          color: #f4a261;
          font-weight: 500;
        }

        .btn-clear:hover {
          background: rgba(244, 162, 97, 0.25);
          border-color: rgba(244, 162, 97, 0.5);
        }

        .btn-backspace {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          color: #e9ecef;
        }

        @media (max-width: 480px) {
          .calculator {
            padding: 24px;
            max-width: 100%;
          }

          .display {
            font-size: 40px;
          }

          .btn {
            padding: 20px;
            font-size: 18px;
          }
        }
      `}</style>

      <div className="calculator">
        <div className="display-container">
          <div className="equation">{equation || '\u00A0'}</div>
          <div className="display">{display}</div>
        </div>

        <div className="buttons">
          <button className="btn btn-clear" onClick={handleClear}>
            <span>AC</span>
          </button>
          <button className="btn btn-backspace" onClick={handleBackspace}>
            <span>⌫</span>
          </button>
          <button className="btn btn-operator" onClick={() => handleOperator('÷')}>
            <span>÷</span>
          </button>
          <button className="btn btn-operator" onClick={() => handleOperator('×')}>
            <span>×</span>
          </button>

          <button className="btn" onClick={() => handleNumber(7)}>
            <span>7</span>
          </button>
          <button className="btn" onClick={() => handleNumber(8)}>
            <span>8</span>
          </button>
          <button className="btn" onClick={() => handleNumber(9)}>
            <span>9</span>
          </button>
          <button className="btn btn-operator" onClick={() => handleOperator('−')}>
            <span>−</span>
          </button>

          <button className="btn" onClick={() => handleNumber(4)}>
            <span>4</span>
          </button>
          <button className="btn" onClick={() => handleNumber(5)}>
            <span>5</span>
          </button>
          <button className="btn" onClick={() => handleNumber(6)}>
            <span>6</span>
          </button>
          <button className="btn btn-operator" onClick={() => handleOperator('+')}>
            <span>+</span>
          </button>

          <button className="btn" onClick={() => handleNumber(1)}>
            <span>1</span>
          </button>
          <button className="btn" onClick={() => handleNumber(2)}>
            <span>2</span>
          </button>
          <button className="btn" onClick={() => handleNumber(3)}>
            <span>3</span>
          </button>
          <button className="btn" onClick={() => handleNumber(0)}>
            <span>0</span>
          </button>

          <button className="btn" onClick={handleDecimal}>
            <span>.</span>
          </button>
          <button className="btn btn-equals" onClick={handleEquals}>
            <span>=</span>
          </button>
        </div>
      </div>
    </div>
  );
}