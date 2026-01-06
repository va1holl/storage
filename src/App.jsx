import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

function App() {
  // Ленивая инициализация - читаем из localStorage при первом рендере
  const [name, setName] = useState(() => {
    return localStorage.getItem('name') || ''
  })
  const [color, setColor] = useState(() => {
    return localStorage.getItem('color') || ''
  })
  const [size, setSize] = useState(() => {
    return localStorage.getItem('size') || ''
  })
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('count')
    return saved ? Number(saved) : 0
  })

  // Сохранение в localStorage при изменении значений
  useEffect(() => {
    localStorage.setItem('name', name)
  }, [name])

  useEffect(() => {
    localStorage.setItem('color', color)
  }, [color])

  useEffect(() => {
    localStorage.setItem('size', size)
  }, [size])

  useEffect(() => {
    localStorage.setItem('count', count.toString())
  }, [count])

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/products" className="nav-link">🛍️ Магазин телефонов</Link>
      </nav>
      
      <div className="inputs">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="name"
        />
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          placeholder="color"
        />
        <input
          type="text"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="size"
        />
      </div>

      <div className="slider-container">
        <input
          type="range"
          min="0"
          max="1000"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="slider"
        />
      </div>

      <div className="display">
        <p><span className="label">name:</span> <span className="value">{name}</span></p>
        <p><span className="label">color:</span> <span className="value">{color}</span></p>
        <p><span className="label">size:</span> <span className="value">{size}</span></p>
        <p><span className="label">count:</span> <span className="value">{count}</span></p>
      </div>
    </div>
  )
}

export default App
