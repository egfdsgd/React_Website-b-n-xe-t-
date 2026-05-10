import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ShowroomPage from './pages/ShowroomPage.jsx'
import CarDetailPage from './pages/CarDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import CartPage from './pages/CartPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import FinancePage from './pages/FinancePage.jsx'
import TestDrivePage from './pages/TestDrivePage.jsx'
import NewsPage from './pages/NewsPage.jsx'
import NewsDetailPage from './pages/NewsDetailPage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import ServicePage from './pages/ServicePage.jsx'
import TradeInPage from './pages/TradeInPage.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/showroom" element={<ShowroomPage />} />
          <Route path="/car/:id" element={<CarDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/test-drive" element={<TestDrivePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/trade-in" element={<TradeInPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
