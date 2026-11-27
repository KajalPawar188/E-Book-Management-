import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function Navbar() {
  const {
    currentUser,
    cart,
    searchQuery,
    setSearchQuery,
    setShowLogoutModal,
  } = useApp()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/recent-books')
  }

  return (
    <>
      <div className="container-fluid p-0 top-accent-bar" />

      <div className="container-fluid p-3 bg-light border-bottom">
        <div className="row align-items-center">
          <div className="col-md-3 text-success mb-2 mb-md-0">
            <Link to="/" className="text-success text-decoration-none">
              <h3 className="mb-0">
                <i className="fa-solid fa-book" /> &nbsp;E-Books
              </h3>
            </Link>
          </div>

          <div className="col-md-5 mb-2 mb-md-0">
            <form className="form-inline" onSubmit={handleSearch}>
              <input
                className="form-control mr-sm-2 flex-grow-1"
                type="search"
                placeholder="Search by book or author..."
                aria-label="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-primary my-2 my-sm-0" type="submit">
                Search
              </button>
            </form>
          </div>

          <div className="col-md-4 text-md-right">
            {currentUser ? (
              <div className="d-inline-flex flex-wrap align-items-center" style={{ gap: '8px' }}>
                {!currentUser.isAdmin && (
                  <Link to="/cart" className="btn btn-outline-primary">
                    <i className="fas fa-cart-plus" /> &nbsp;Cart ({cart.length})
                  </Link>
                )}
                <Link
                  to={currentUser.isAdmin ? '/admin' : '/home'}
                  className="btn btn-success text-white"
                >
                  <i className="fas fa-user" /> &nbsp;{currentUser.name}
                </Link>
                <button
                  type="button"
                  onClick={() => setShowLogoutModal(true)}
                  className="btn btn-primary text-white"
                >
                  <i className="fas fa-sign-out-alt" /> &nbsp;Logout
                </button>
              </div>
            ) : (
              <div className="d-inline-flex flex-wrap" style={{ gap: '8px' }}>
                <Link to="/login" className="btn btn-success">
                  <i className="fas fa-sign-in-alt" /> &nbsp;Login
                </Link>
                <Link to="/register" className="btn btn-primary text-white">
                  <i className="fas fa-user-plus" /> &nbsp;Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-custom px-3">
        <Link className="navbar-brand" to="/">
          <i className="fas fa-home" /> &nbsp;Home
        </Link>

        <div className="collapse navbar-collapse show" id="navbarSupportedContent">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
                to="/recent-books"
              >
                <i className="fas fa-book-open" /> &nbsp;Recent Book
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
                to="/new-books"
              >
                <i className="fas fa-book-open" /> &nbsp;New Book
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
                to="/old-books"
              >
                <i className="fas fa-book-open" /> &nbsp;Old Book
              </NavLink>
            </li>
            {currentUser?.isAdmin && (
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
                  to="/admin"
                >
                  <i className="fas fa-user-shield" /> &nbsp;Admin Panel
                </NavLink>
              </li>
            )}
          </ul>

          <div className="form-inline my-2 my-lg-0" style={{ gap: '8px' }}>
            <button
              className="btn btn-success my-2 my-sm-0"
              type="button"
              onClick={() => navigate(currentUser ? (currentUser.isAdmin ? '/admin' : '/home') : '/login')}
            >
              <i className="fas fa-cog" /> &nbsp;Setting
            </button>
            <button
              className="btn btn-primary my-2 my-sm-0"
              type="button"
              onClick={() => navigate('/contact')}
            >
              <i className="fa-solid fa-address-book" /> &nbsp;Contact Us
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}
