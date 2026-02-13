import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("")
  const [result, setResult] = useState(null)

  function handleAdd() {
    setResult(Number(num1) + Number(num2))
  }
  function handleSubtract() {
    setResult(Number(num1) - Number(num2))
  }
  function handleMultiply() {
    setResult(Number(num1) * Number(num2))
  }
  function handleDivide() {
    if (Number(num2) !== 0) {
      setResult(Number(num1) / Number(num2))
    } else {
      setResult("Cannot divide by zero")
    }
  } 
  function handleClear() {
    setNum1("")
    setNum2("")
    setResult(null)
  }
  return (
    <div className="app">
      <div className="calculator">
        <h1 className="calculator__title">Calculator</h1>

        <div className="calculator__inputs">
          <input className="calculator__input" type="number" value={num1} onChange={(e) => setNum1(e.target.value)} placeholder="Number 1" />
          <input className="calculator__input" type="number" value={num2} onChange={(e) => setNum2(e.target.value)} placeholder="Number 2" />
        </div>
        
        <div className="calculator__buttons">
          <button className="btn btn--primary" onClick={handleAdd}>Add</button>
          <button className="btn" onClick={handleSubtract}>Subtract</button>
          <button className="btn" onClick={handleMultiply}>Multiply</button>
          <button className="btn" onClick={handleDivide}>Divide</button>
          <button className="btn btn--clear" onClick={handleClear}>Clear</button>
        </div>

        {result !== null && (
          <div className="calculator__result">
            <h2>Result: <span className="result-value">{result}</span></h2>
          </div>
        )}
      </div>
    </div>
  )
}

export default App