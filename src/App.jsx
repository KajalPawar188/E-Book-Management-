import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AdminNavbar from './components/AdminNavbar'
import Footer from './components/Footer'
import LogoutModal from './components/LogoutModal'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import { AppProvider } from './context/AppContext'
import BooksCategoryPage from './pages/BooksCategoryPage'
import CartPage from './pages/CartPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import UserHomePage from './pages/UserHomePage'
import ViewBookPage from './pages/ViewBookPage'
import AddBookPage from './pages/admin/AddBookPage'
import AdminHomePage from './pages/admin/AdminHomePage'
import AllBooksPage from './pages/admin/AllBooksPage'
import EditBookPage from './pages/admin/EditBookPage'
import OrdersPage from './pages/admin/OrdersPage'

function AppLayout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div className="app-shell">
      {isAdminRoute ? <AdminNavbar /> : <Navbar />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/recent-books"
            element={<BooksCategoryPage title="Recent Books" />}
          />
          <Route
            path="/new-books"
            element={<BooksCategoryPage title="New Books" category="New" />}
          />
          <Route
            path="/old-books"
            element={<BooksCategoryPage title="Old Books" category="Old" />}
          />
          <Route path="/book/:id" element={<ViewBookPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<UserHomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/admin" element={<AdminHomePage />} />
          <Route path="/admin/add-books" element={<AddBookPage />} />
          <Route path="/admin/all-books" element={<AllBooksPage />} />
          <Route path="/admin/edit-book/:id" element={<EditBookPage />} />
          <Route path="/admin/orders" element={<OrdersPage />} />
        </Routes>
      </main>
      <Footer />
      <LogoutModal />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppProvider>
  )
}
