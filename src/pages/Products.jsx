import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'

const phones = [
  { id: 1, name: 'iPhone 15 Pro', price: 999 },
  { id: 2, name: 'Samsung Galaxy S24', price: 899 },
  { id: 3, name: 'Google Pixel 8', price: 699 },
  { id: 4, name: 'OnePlus 12', price: 799 },
  { id: 5, name: 'Xiaomi 14', price: 599 },
  { id: 6, name: 'Sony Xperia 1 V', price: 1099 },
]

function Products() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (phone) => {
    const existingItem = cart.find(item => item.id === phone.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === phone.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...phone, quantity: 1 }])
    }
  }

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="products-page">
      <header className="header">
        <h1>Магазин телефонов</h1>
        <Link to="/cart" className="cart-link">
          🛒 Корзина ({cartItemsCount})
        </Link>
      </header>

      <div className="products-grid">
        {phones.map(phone => (
          <div key={phone.id} className="product-card">
            <h3>{phone.name}</h3>
            <p className="price">${phone.price}</p>
            <button onClick={() => addToCart(phone)} className="buy-btn">
              Купить
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
