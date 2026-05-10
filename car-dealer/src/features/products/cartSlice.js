import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    testDrives: [],
  },
  reducers: {
    addToCart(state, action) {
      const exists = state.items.find(i => i.id === action.payload.id)
      if (!exists) state.items.push(action.payload)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
    bookTestDrive(state, action) {
      state.testDrives.push(action.payload)
    },
  },
})

export const { addToCart, removeFromCart, clearCart, bookTestDrive } = cartSlice.actions
export default cartSlice.reducer
