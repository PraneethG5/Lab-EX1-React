import { useState } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState('')
  const [factorial, setFactorial] = useState(null)
  const [isPrime, setIsPrime] = useState(null)
  const [sumOfDigits, setSumOfDigits] = useState(null)

  // Calculate Factorial
  const calculateFactorial = (n) => {
    if (n < 0) return 'Invalid (negative number)'
    if (n === 0 || n === 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) {
      result *= i
    }
    return result
  }

  // Check Prime Number
  const checkPrime = (n) => {
    if (n <= 1) return false
    if (n === 2) return true
    if (n % 2 === 0) return false
    
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      if (n % i === 0) return false
    }
    return true
  }

  // Calculate Sum of Digits
  const calculateSumOfDigits = (n) => {
    const digits = Math.abs(n).toString().split('')
    return digits.reduce((sum, digit) => sum + parseInt(digit), 0)
  }

  const handleCalculate = () => {
    const num = parseInt(number)
    
    if (isNaN(num)) {
      alert('Please enter a valid number')
      return
    }

    setFactorial(calculateFactorial(num))
    setIsPrime(checkPrime(num))
    setSumOfDigits(calculateSumOfDigits(num))
  }

  const handleReset = () => {
    setNumber('')
    setFactorial(null)
    setIsPrime(null)
    setSumOfDigits(null)
  }

  return (
    <div className="container">
      <h1>Number Operations Calculator</h1>
      <p className="subtitle">Factorial, Prime Check & Sum of Digits</p>
      
      <div className="input-section">
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
          className="number-input"
        />
        <div className="button-group">
          <button onClick={handleCalculate} className="btn-calculate">
            Calculate All
          </button>
          <button onClick={handleReset} className="btn-reset">
            Reset
          </button>
        </div>
      </div>

      <div className="results-container">
        {factorial !== null && (
          <div className="result-card">
            <h3>Factorial</h3>
            <p className="result-value">{number}! = {factorial}</p>
          </div>
        )}

        {isPrime !== null && (
          <div className="result-card">
            <h3>Prime Number Check</h3>
            <p className="result-value">
              {number} is {isPrime ? '' : 'NOT '}a prime number
            </p>
            <div className={`badge ${isPrime ? 'badge-prime' : 'badge-not-prime'}`}>
              {isPrime ? '✓ PRIME' : '✗ NOT PRIME'}
            </div>
          </div>
        )}

        {sumOfDigits !== null && (
          <div className="result-card">
            <h3>Sum of Digits</h3>
            <p className="result-value">Sum = {sumOfDigits}</p>
            <p className="breakdown">
              {Math.abs(parseInt(number)).toString().split('').join(' + ')} = {sumOfDigits}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
