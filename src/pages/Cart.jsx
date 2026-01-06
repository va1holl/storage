import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'

function Cart() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id)
      return
    }
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="cart-page">
      <header className="header">
        <Link to="/products" className="back-link">← Назад к товарам</Link>
        <h1>Корзина</h1>
      </header>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Корзина пуста</p>
          <Link to="/products" className="shop-link">Перейти к покупкам</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">${item.price}</p>
                </div>
                <div className="item-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span className="quantity">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  ${item.price * item.quantity}
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>Итого:</span>
            <span className="total-price">${total}</span>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
