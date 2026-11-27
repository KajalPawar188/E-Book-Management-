import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'

export default function AdminHomePage() {
  const { currentUser, setShowLogoutModal, books, orders } = useApp()

  if (!currentUser || !currentUser.isAdmin) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="container" style={{ marginTop: '80px', marginBottom: '80px' }}>
      <div className="row p-4">
        <div className="col-md-3 mb-4">
          <Link to="/admin/add-books" className="admin-card-link">
            <div className="card crd-ho admin-dash-card p-2">
              <div className="card-body text-center">
                <i className="fas fa-plus-square fa-3x text-primary mb-2" />
                <h3>Add Books</h3>
                <p className="text-muted mb-0">------------------</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-3 mb-4">
          <Link to="/admin/all-books" className="admin-card-link">
            <div className="card crd-ho admin-dash-card p-2">
              <div className="card-body text-center">
                <i className="fas fa-book-open fa-3x text-danger mb-2" />
                <h3>All Books</h3>
                <p className="text-muted mb-0">{books.length} Books</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-3 mb-4">
          <Link to="/admin/orders" className="admin-card-link">
            <div className="card crd-ho admin-dash-card p-2">
              <div className="card-body text-center">
                <i className="fas fa-box-open fa-3x text-warning mb-2" />
                <h3>Orders</h3>
                <p className="text-muted mb-0">{orders.length} Orders</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-3 mb-4">
          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="admin-card-link w-100 border-0 bg-transparent p-0"
          >
            <div className="card crd-ho admin-dash-card p-2">
              <div className="card-body text-center">
                <i className="fas fa-sign-out-alt fa-3x text-success mb-2" />
                <h3>Logout</h3>
                <p className="text-muted mb-0">------------------</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
