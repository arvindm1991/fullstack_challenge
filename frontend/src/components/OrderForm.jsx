import { useState } from 'react'
// import api from '../api'

function OrderForm({ selectedProduct, onOrderSuccess }) {
  const [quantity, setQuantity] = useState(1)
  const [discountCode, setDiscountCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // TODO: Challenge 2 - Implement order submission
  //   1. Use the api client (import it above) to call POST /orders
  //   2. Send { productId, quantity, discountCode } as the request body
  //   3. On success, call onOrderSuccess with the response data
  //   4. Handle errors and display them
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!selectedProduct) {
      setError('Please select a product first')
      return
    }

    // TODO: Challenge 2 - Send the order to the API
    setError('Challenge 2: Implement the order submission!')
  }

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      {selectedProduct ? (
        <div className="selected-product">
          <img
            src={selectedProduct.imageUrl}
            alt={selectedProduct.name}
            className="selected-product-image"
          />
          <div>
            <h3>{selectedProduct.name}</h3>
            <p>${selectedProduct.listingPrice?.toFixed(2)} each</p>
          </div>
        </div>
      ) : (
        <p className="no-selection">
          👆 Click a product above to select it for ordering
        </p>
      )}

      <div className="form-group">
        <label htmlFor="quantity">Quantity:</label>
        <input
          id="quantity"
          type="number"
          min="1"
          max={selectedProduct?.availableQuantity || 99}
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
        />
      </div>

      {/* TODO: Challenge 3 - Add a discount code input field */}
      {/* 
      <div className="form-group">
        <label htmlFor="discountCode">Discount Code:</label>
        <input
          id="discountCode"
          type="text"
          placeholder="Enter coupon code"
          value={discountCode}
          onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
        />
      </div>
      */}

      {error && <div className="form-error">{error}</div>}

      <button
        type="submit"
        className="submit-btn"
        disabled={!selectedProduct || loading}
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </form>
  )
}

export default OrderForm
