import { Link } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function AdminNavbar() {
  const { currentUser, setShowLogoutModal } = useApp()

  return (
    <>
      <div className="container-fluid p-0 top-accent-bar" />

      <div className="container-fluid p-3 bg-light border-bottom">
        <div className="row align-items-center">
          <div className="col-md-4 text-success">
            <Link to="/admin" className="text-success text-decoration-none">
              <h3 className="mb-0">
                <i className="fa-solid fa-book" /> &nbsp;E-Books
              </h3>
            </Link>
          </div>
          <div className="col-md-4" />
          <div className="col-md-4 text-md-right mt-2 mt-md-0">
            <div className="d-inline-flex" style={{ gap: '8px' }}>
              <span className="btn btn-success text-white">
                <i className="fas fa-user-plus" /> &nbsp;{currentUser?.name || 'Admin'}
              </span>
              <button
                type="button"
                className="btn btn-primary text-white"
                onClick={() => setShowLogoutModal(true)}
              >
                <i className="fas fa-sign-in-alt" /> &nbsp;Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-custom px-3">
        <Link className="navbar-brand" to="/admin">
          <i className="fas fa-home" /> &nbsp;Home
        </Link>
        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/admin/add-books">
                Add Books
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/all-books">
                All Books
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/orders">
                Orders
              </Link>
            </li>
          </ul>
          <Link to="/" className="btn btn-outline-light btn-sm">
            View Storefront
          </Link>
        </div>
      </nav>
    </>
  )
}
