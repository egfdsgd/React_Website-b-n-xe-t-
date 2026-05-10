import { createSlice } from '@reduxjs/toolkit'

const cars = [
  { id: 1, name: 'BMW X7 2024', brand: 'BMW', price: 6800000000, category: 'SUV', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 7, color: 'Đen', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', badge: 'Mới nhất', rating: 4.9, reviews: 128, hp: 340, featured: true },
  { id: 2, name: 'Mercedes GLE 2024', brand: 'Mercedes', price: 5900000000, category: 'SUV', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 5, color: 'Trắng', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', badge: 'Hot', rating: 4.8, reviews: 95, hp: 367, featured: true },
  { id: 3, name: 'Porsche 911 Turbo S', brand: 'Porsche', price: 12500000000, category: 'Sport', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 2, color: 'Đỏ', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80', badge: 'Siêu xe', rating: 5.0, reviews: 67, hp: 650, featured: true },
  { id: 4, name: 'Tesla Model S Plaid', brand: 'Tesla', price: 3900000000, category: 'Sedan', year: 2024, km: 0, fuel: 'Điện', transmission: 'Tự động', seats: 5, color: 'Xanh', image: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&q=80', badge: 'EV', rating: 4.7, reviews: 203, hp: 1020, featured: true },
  { id: 5, name: 'Audi Q8 e-tron', brand: 'Audi', price: 5200000000, category: 'SUV', year: 2024, km: 0, fuel: 'Điện', transmission: 'Tự động', seats: 5, color: 'Bạc', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80', badge: 'EV', rating: 4.6, reviews: 87, hp: 402, featured: false },
  { id: 6, name: 'Lamborghini Urus', brand: 'Lamborghini', price: 19000000000, category: 'SUV', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 5, color: 'Vàng', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80', badge: 'Siêu xe', rating: 5.0, reviews: 43, hp: 650, featured: false },
  { id: 7, name: 'Toyota Camry 2024', brand: 'Toyota', price: 1350000000, category: 'Sedan', year: 2024, km: 0, fuel: 'Hybrid', transmission: 'Tự động', seats: 5, color: 'Xám', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80', badge: 'Bán chạy', rating: 4.5, reviews: 456, hp: 218, featured: false },
  { id: 8, name: 'Range Rover Sport', brand: 'Land Rover', price: 7800000000, category: 'SUV', year: 2024, km: 0, fuel: 'Hybrid', transmission: 'Tự động', seats: 5, color: 'Xanh đen', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80', badge: 'Luxury', rating: 4.7, reviews: 112, hp: 530, featured: false },
  { id: 9, name: 'Ferrari Roma', brand: 'Ferrari', price: 22000000000, category: 'Sport', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 2, color: 'Đỏ', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80', badge: 'Siêu xe', rating: 5.0, reviews: 28, hp: 620, featured: false },
  { id: 10, name: 'Hyundai Tucson 2024', brand: 'Hyundai', price: 1050000000, category: 'SUV', year: 2024, km: 0, fuel: 'Xăng', transmission: 'Tự động', seats: 5, color: 'Xanh lam', image: 'https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?w=800&q=80', badge: 'Giá tốt', rating: 4.3, reviews: 334, hp: 187, featured: false },
  { id: 11, name: 'Volvo XC90 2024', brand: 'Volvo', price: 4200000000, category: 'SUV', year: 2024, km: 0, fuel: 'Hybrid', transmission: 'Tự động', seats: 7, color: 'Trắng', image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&q=80', badge: 'An toàn', rating: 4.6, reviews: 178, hp: 455, featured: false },
  { id: 12, name: 'Honda Accord 2024', brand: 'Honda', price: 1280000000, category: 'Sedan', year: 2024, km: 0, fuel: 'Hybrid', transmission: 'Tự động', seats: 5, color: 'Đen', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80', badge: 'Bán chạy', rating: 4.4, reviews: 521, hp: 204, featured: false },
]

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    all: cars,
    filtered: cars,
    selectedCategory: 'Tất cả',
    searchQuery: '',
    sortBy: 'featured',
    priceRange: [0, 25000000000],
    favorites: [],
    compareList: [],
  },
  reducers: {
    filterByCategory(state, action) {
      state.selectedCategory = action.payload
      state.filtered = applyFilters(state)
    },
    setSearch(state, action) {
      state.searchQuery = action.payload
      state.filtered = applyFilters(state)
    },
    setSortBy(state, action) {
      state.sortBy = action.payload
      state.filtered = applyFilters(state)
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload
      state.filtered = applyFilters(state)
    },
    toggleFavorite(state, action) {
      const id = action.payload
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(f => f !== id)
      } else {
        state.favorites.push(id)
      }
    },
    toggleCompare(state, action) {
      const id = action.payload
      if (state.compareList.includes(id)) {
        state.compareList = state.compareList.filter(c => c !== id)
      } else if (state.compareList.length < 3) {
        state.compareList.push(id)
      }
    },
  },
})

function applyFilters(state) {
  let result = [...state.all]
  if (state.selectedCategory !== 'Tất cả') {
    result = result.filter(c => c.category === state.selectedCategory)
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase()
    result = result.filter(c => c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q))
  }
  result = result.filter(c => c.price >= state.priceRange[0] && c.price <= state.priceRange[1])
  if (state.sortBy === 'price-asc') result.sort((a, b) => a.price - b.price)
  else if (state.sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
  else if (state.sortBy === 'rating') result.sort((a, b) => b.rating - a.rating)
  else result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  return result
}

export const { filterByCategory, setSearch, setSortBy, setPriceRange, toggleFavorite, toggleCompare } = productsSlice.actions
export default productsSlice.reducer
