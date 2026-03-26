import * as React from 'react';
import './style';

export interface CalculatorProps {
  className?: string;
  style?: React.CSSProperties;
  onResult?: (result: string) => void;
}

type OpType = '+' | '-' | '×' | '÷' | null;

export default function Calculator(props: CalculatorProps) {
  const { className = '', style = {}, onResult } = props;

  const [display, setDisplay] = React.useState('0');
  const [operand, setOperand] = React.useState<string | null>(null);
  const [operator, setOperator] = React.useState<OpType>(null);
  const [waitingForOperand, setWaitingForOperand] = React.useState(false);
  const [activeOp, setActiveOp] = React.useState<OpType>(null);
  const [expression, setExpression] = React.useState('');

  const calculate = (a: string, op: OpType, b: string): string => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result: number;
    switch (op) {
      case '+': result = numA + numB; break;
      case '-': result = numA - numB; break;
      case '×': result = numA * numB; break;
      case '÷':
        if (numB === 0) return 'Error';
        result = numA / numB;
        break;
      default: return b;
    }
    // Avoid floating point noise
    const str = parseFloat(result.toPrecision(12)).toString();
    return str;
  };

  const handleDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const handleDot = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (op: OpType) => {
    const current = display;
    if (operand !== null && !waitingForOperand) {
      const result = calculate(operand, operator, current);
      setDisplay(result);
      setExpression(result + ' ' + op);
      setOperand(result);
    } else {
      setExpression(current + ' ' + op);
      setOperand(current);
    }
    setOperator(op);
    setActiveOp(op);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (operand === null || operator === null) return;
    const result = calculate(operand, operator, display);
    setExpression(operand + ' ' + operator + ' ' + display + ' =');
    setDisplay(result);
    setOperand(null);
    setOperator(null);
    setActiveOp(null);
    setWaitingForOperand(true);
    onResult && onResult(result);
  };

  const handleClear = () => {
    setDisplay('0');
    setOperand(null);
    setOperator(null);
    setActiveOp(null);
    setWaitingForOperand(false);
    setExpression('');
  };

  const handleToggleSign = () => {
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  const handlePercent = () => {
    if (display === 'Error') return;
    const val = parseFloat(display) / 100;
    setDisplay(parseFloat(val.toPrecision(12)).toString());
  };

  const buttons: { label: string; type: 'func' | 'op' | 'num'; action: () => void; wide?: boolean }[] = [
    { label: 'AC', type: 'func', action: handleClear },
    { label: '+/-', type: 'func', action: handleToggleSign },
    { label: '%', type: 'func', action: handlePercent },
    { label: '÷', type: 'op', action: () => handleOperator('÷') },

    { label: '7', type: 'num', action: () => handleDigit('7') },
    { label: '8', type: 'num', action: () => handleDigit('8') },
    { label: '9', type: 'num', action: () => handleDigit('9') },
    { label: '×', type: 'op', action: () => handleOperator('×') },

    { label: '4', type: 'num', action: () => handleDigit('4') },
    { label: '5', type: 'num', action: () => handleDigit('5') },
    { label: '6', type: 'num', action: () => handleDigit('6') },
    { label: '-', type: 'op', action: () => handleOperator('-') },

    { label: '1', type: 'num', action: () => handleDigit('1') },
    { label: '2', type: 'num', action: () => handleDigit('2') },
    { label: '3', type: 'num', action: () => handleDigit('3') },
    { label: '+', type: 'op', action: () => handleOperator('+') },

    { label: '0', type: 'num', action: () => handleDigit('0'), wide: true },
    { label: '.', type: 'num', action: handleDot },
    { label: '=', type: 'op', action: handleEquals },
  ];

  return (
    <div className={`vin-calculator ${className}`} style={style}>
      <div className="vin-calculator-display">
        <div className="vin-calculator-expression">{expression}</div>
        <div className="vin-calculator-value">{display}</div>
      </div>
      <div className="vin-calculator-buttons">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            className={[
              'vin-calc-btn',
              `btn-${btn.type}`,
              btn.wide ? 'btn-zero' : '',
              btn.type === 'op' && activeOp === btn.label ? 'active' : '',
            ].filter(Boolean).join(' ')}
            onClick={btn.action}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
