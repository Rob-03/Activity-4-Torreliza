import { useEffect } from 'react'
import './BillingDetails.css'

function BillingDetails({ billingData }) {
  useEffect(() => {
    if (billingData) {
      console.log('BillingDetails component mounted with data:', billingData)
    }
  }, [billingData])

  if (!billingData) {
    return null
  }

  return (
    <div className="billing-details">
      <h2>Billing Details</h2>
      <div className="billing-content">
        <div className="billing-item">
          <span className="billing-label">Product Name:</span>
          <span className="billing-value">{billingData.productName}</span>
        </div>
        <div className="billing-item">
          <span className="billing-label">Quantity:</span>
          <span className="billing-value">{billingData.quantity}</span>
        </div>
        <div className="billing-item">
          <span className="billing-label">Unit Price:</span>
          <span className="billing-value">${billingData.unitPrice.toFixed(2)}</span>
        </div>
        <div className="billing-item total">
          <span className="billing-label">Total Price:</span>
          <span className="billing-value">${billingData.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

export default BillingDetails
