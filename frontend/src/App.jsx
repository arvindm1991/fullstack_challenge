import { useState, useEffect } from 'react'
import './App.css'
import ProductList from './components/ProductList'
import OrderForm from './components/OrderForm'

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [orderSuccess, setOrderSuccess] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛒 E-Commerce Store</h1>
        <p>Welcome to our store! Browse products and place your order.</p>
      </header>

      <main className="app-main">
        <section className="products-section">
          <h2>Products</h2>
          {/* TODO: Challenge 1 - The ProductList component should display all products */}
          <ProductList onSelectProduct={setSelectedProduct} />
        </section>

        <section className="order-section">
          <h2>Place Order</h2>
          {/* TODO: Challenge 2 & 3 - The OrderForm handles ordering and discount codes */}
          <OrderForm
            selectedProduct={selectedProduct}
            onOrderSuccess={(order) => {
              setOrderSuccess(order)
              setSelectedProduct(null)
            }}
          />
          {orderSuccess && (
            <div className="order-confirmation">
              <h3>✅ Order Confirmed!</h3>
              <p>Order ID: {orderSuccess.id}</p>
              <p>Total: ${orderSuccess.totalPrice?.toFixed(2)}</p>
              <p>Status: {orderSuccess.status}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
