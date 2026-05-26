import { useEffect, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'iPhone 15' },
  { id: 2, name: 'Samsung Galaxy' },
  { id: 3, name: 'MacBook Pro' },
  { id: 4, name: 'AirPods Pro' },
  { id: 5, name: 'Sony Headphones' },
]

function App() {
  const [search, setSearch] = useState('')
  const [filteredProducts, setFilteredProducts] = useState(products)

  useEffect(() => {
    setFilteredProducts(
      products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      )
    )
  }, [])

  return (
    <div className="app">
      <h1>Product Search</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="product-list">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            {product.name}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App