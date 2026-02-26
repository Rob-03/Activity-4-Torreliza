import { useState } from 'react'
import './ProductDetails.css'

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unitPrice, setUnitPrice] = useState('')

  const handleCalculate = () => {
    if (productName && quantity && unitPrice) {
      const total = parseFloat(quantity) * parseFloat(unitPrice)
      onCalculate({
        productName,
        quantity: parseFloat(quantity),
        unitPrice: parseFloat(unitPrice),
        total
      })
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleReset = () => {
    setProductName('')
    setQuantity('')
    setUnitPrice('')
    onReset()
  }

  return (
    <div className="product-details">
      <h2>Product Details</h2>
      <form className="product-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name:</label>
          <input
            id="productName"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity:</label>
          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="unitPrice">Unit Price:</label>
          <input
            id="unitPrice"
            type="number"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
            placeholder="Enter unit price"
            min="0"
            step="0.01"
          />
        </div>

        <div className="button-group">
          <button
            type="button"
            className="btn btn-calculate"
            onClick={handleCalculate}
          >
            Calculate
          </button>
          <button
            type="button"
            className="btn btn-reset"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProductDetails
