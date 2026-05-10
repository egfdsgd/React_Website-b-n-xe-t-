import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './features/products/productsSlice.js'
import cartReducer from './features/products/cartSlice.js'

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
})

export default store
