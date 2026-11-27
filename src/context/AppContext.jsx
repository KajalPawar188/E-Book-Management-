import { useState } from 'react'
import { INITIAL_BOOKS, INITIAL_ORDERS, INITIAL_USERS } from '../data/mockData'
import { AppContext } from './useApp'

export function AppProvider({ children }) {
  const [books, setBooks] = useState(INITIAL_BOOKS)
  const [users, setUsers] = useState(INITIAL_USERS)
  const [orders, setOrders] = useState(INITIAL_ORDERS)
  const [currentUser, setCurrentUser] = useState(null) // { id, name, email, phone, isAdmin }
  const [cart, setCart] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const showToast = (msg) => {
    setToastMessage(msg)
    window.clearTimeout(window.__ebookToastTimer)
    window.__ebookToastTimer = window.setTimeout(() => {
      setToastMessage('')
    }, 2500)
  }

  const login = (email, password) => {
    if (email === 'kajalpawar@gmail.com' && password === 'admin') {
      const adminUser = {
        id: 0,
        name: 'Admin',
        email,
        phone: '9999999999',
        isAdmin: true,
      }
      setCurrentUser(adminUser)
      return { ok: true, isAdmin: true }
    }

    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (found) {
      setCurrentUser({ ...found, isAdmin: false })
      return { ok: true, isAdmin: false }
    }

    return { ok: false, message: 'Email & password Invalid' }
  }

  const register = ({ name, email, phone, password, agreed }) => {
    if (!agreed) {
      return { ok: false, message: 'Please check Agree Terms & Condition' }
    }
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      return { ok: false, message: 'User already exists with this email' }
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password,
      adress: '',
      landmark: '',
      pincode: '',
    }
    setUsers((prev) => [...prev, newUser])
    return { ok: true, message: 'Registration Successfully' }
  }

  const logout = () => {
    setCurrentUser(null)
    setCart([])
    setShowLogoutModal(false)
    showToast('Logout Successfully')
  }

  const addToCart = (book) => {
    if (!currentUser) {
      return false
    }
    const cartItem = {
      cid: Date.now() + Math.random(),
      bid: book.bookid,
      uid: currentUser.id,
      bookname: book.bookname,
      auther: book.auther,
      price: Number(book.price),
      photoName: book.photoName,
    }
    setCart((prev) => [...prev, cartItem])
    showToast('Book Added to Cart')
    return true
  }

  const removeFromCart = (cid) => {
    setCart((prev) => prev.filter((item) => item.cid !== cid))
    showToast('Book Removed from Cart')
  }

  const placeOrder = ({ userName, email, phone, address, paymentType }) => {
    const newOrders = cart.map((item, idx) => ({
      orderId: `BOOK-ORD-${String(orders.length + idx + 1).padStart(3, '0')}`,
      userName,
      email,
      address,
      phone,
      bookname: item.bookname,
      auther: item.auther,
      price: String(item.price),
      paymentType,
    }))
    setOrders((prev) => [...newOrders, ...prev])
    setCart([])
    showToast('Order Placed Successfully')
  }

  const addBook = ({ bookname, auther, price, bookCategory, statuss, photoName }) => {
    const nextId = books.length > 0 ? Math.max(...books.map((b) => b.bookid)) + 1 : 1
    const newBook = {
      bookid: nextId,
      bookname,
      auther,
      price: String(price),
      bookCategory,
      statuss,
      photoName: photoName || 'imge1.jpeg',
      email: currentUser?.email || 'admin@ebooks.com',
    }
    setBooks((prev) => [newBook, ...prev])
    showToast('Book Add Successfully')
  }

  const updateBook = (bookid, updates) => {
    setBooks((prev) =>
      prev.map((b) => (b.bookid === Number(bookid) ? { ...b, ...updates } : b))
    )
    showToast('Book Update Successfully')
  }

  const deleteBook = (bookid) => {
    setBooks((prev) => prev.filter((b) => b.bookid !== Number(bookid)))
    showToast('Book Delete Successfully')
  }

  const updateProfile = (updates) => {
    if (!currentUser) return
    const updated = { ...currentUser, ...updates }
    setCurrentUser(updated)
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)))
    showToast('Profile Updated')
  }

  return (
    <AppContext.Provider
      value={{
        books,
        orders,
        currentUser,
        cart,
        searchQuery,
        setSearchQuery,
        toastMessage,
        showToast,
        showLogoutModal,
        setShowLogoutModal,
        login,
        register,
        logout,
        addToCart,
        removeFromCart,
        placeOrder,
        addBook,
        updateBook,
        deleteBook,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
