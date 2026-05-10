import { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../features/products/productsSlice'
import { addToCart, removeFromCart } from '../features/products/cartSlice'
import { useNavigate } from 'react-router-dom'

export function useFavorite(carId) {
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.products.favorites)
  const isFav = favorites.includes(carId)
  const toggle = useCallback(() => dispatch(toggleFavorite(carId)), [carId, dispatch])
  return { isFav, toggle }
}

export function useCart() {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const add = useCallback((car) => dispatch(addToCart(car)), [dispatch])
  const remove = useCallback((id) => dispatch(removeFromCart(id)), [dispatch])
  const isInCart = useCallback((id) => cartItems.some(i => i.id === id), [cartItems])
  return { cartItems, add, remove, isInCart, count: cartItems.length }
}

export function useScrollTop() {
  const navigate = useNavigate()
  const go = useCallback((path) => {
    navigate(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [navigate])
  return go
}

export function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return count
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch { return initialValue }
  })
  const setItem = (newValue) => {
    try {
      setValue(newValue)
      window.localStorage.setItem(key, JSON.stringify(newValue))
    } catch {}
  }
  return [value, setItem]
}
