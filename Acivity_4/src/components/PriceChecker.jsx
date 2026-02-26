import { useState, useEffect } from 'react'
import ProductDetails from './ProductDetails'
import BillingDetails from './BillingDetails'
import './PriceChecker.css'

function PriceChecker() {
  const [billingData, setBillingData] = useState(null)

  useEffect(() => {
    document.title = 'Price Checker'
  }, [])

  const handleCalculate = (data) => {
    setBillingData(data)
  }

  const handleReset = () => {
    setBillingData(null)
  }

  return (
    <div className="price-checker">
      <h1>Price Checker Tool</h1>
      <div className="price-checker-content">
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        {billingData && <BillingDetails billingData={billingData} />}
      </div>
    </div>
  )
}

export default PriceChecker
