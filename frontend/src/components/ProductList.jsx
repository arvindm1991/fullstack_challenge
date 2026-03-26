import { useState, useEffect } from 'react'
// import api from '../api'

function ProductList({ onSelectProduct }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sortField, setSortField] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')

  // TODO: Challenge 1 - Fetch products from the API
  //   1. Use the api client (import it above) to call GET /products
  //   2. Set the products state with the response data
  //   3. Handle loading and error states
  //
  // useEffect(() => {
  //   // fetch products here
  // }, [])

  useEffect(() => {
    // Remove this placeholder once you fetch real data
    setLoading(false)
  }, [])

  // TODO: Challenge 1 - Implement sorting
  //   Sort the products array by sortField (name or listingPrice)
  //   in the sortDirection (asc or desc)
  const sortedProducts = [...products]

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  if (loading) return <div className="loading">Loading products...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="product-list">
      <div className="sort-controls">
        <button
          className={`sort-btn ${sortField === 'name' ? 'active' : ''}`}
          onClick={() => handleSort('name')}
        >
          Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
        <button
          className={`sort-btn ${sortField === 'listingPrice' ? 'active' : ''}`}
          onClick={() => handleSort('listingPrice')}
        >
          Price {sortField === 'listingPrice' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
      </div>

      {sortedProducts.length === 0 ? (
        <p className="no-products">
          No products found. Complete Challenge 1 to fetch products from the API!
        </p>
      ) : (
        <div className="product-grid">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => onSelectProduct(product)}
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">${product.listingPrice?.toFixed(2)}</p>
                <p className="product-stock">
                  {product.availableQuantity > 0
                    ? `${product.availableQuantity} in stock`
                    : 'Out of stock'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList
