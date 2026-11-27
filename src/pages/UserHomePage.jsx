import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function UserHomePage() {
  const { currentUser, cart, orders, updateProfile } = useApp()
  const [address, setAddress] = useState(currentUser?.adress || '')
  const [landmark, setLandmark] = useState(currentUser?.landmark || '')
  const [pincode, setPincode] = useState(currentUser?.pincode || '')

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (currentUser.isAdmin) {
    return <Navigate to="/admin" replace />
  }

  const userOrders = orders.filter(
    (o) => o.email.toLowerCase() === currentUser.email.toLowerCase()
  )

  const handleSaveAddress = (e) => {
    e.preventDefault()
    updateProfile({ adress: address, landmark, pincode })
  }

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h2 className="text-primary">Hello, {currentUser.name}</h2>
        <p className="text-muted">Manage your cart, delivery address, and recent orders</p>
      </div>

      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <Link to="/cart" className="admin-card-link">
            <div className="card admin-dash-card p-3 text-center shadow-sm">
              <div className="card-body">
                <i className="fas fa-cart-plus fa-3x text-primary mb-2" />
                <h4>My Cart ({cart.length})</h4>
                <p className="text-muted small mb-0">View items &amp; checkout</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <Link to="/new-books" className="admin-card-link">
            <div className="card admin-dash-card p-3 text-center shadow-sm">
              <div className="card-body">
                <i className="fas fa-book-open fa-3x text-success mb-2" />
                <h4>Browse Books</h4>
                <p className="text-muted small mb-0">Explore New &amp; Old books</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 text-center shadow-sm">
            <div className="card-body">
              <i className="fas fa-box-open fa-3x text-warning mb-2" />
              <h4>My Orders ({userOrders.length})</h4>
              <p className="text-muted small mb-0">Orders placed from your account</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="text-primary mb-3">Delivery Address Settings</h5>
              <form onSubmit={handleSaveAddress}>
                <div className="form-group">
                  <label>Full Address</label>
                  <input
                    type="text"
                    className="form-control"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, House No."
                  />
                </div>
                <div className="form-group">
                  <label>Landmark</label>
                  <input
                    type="text"
                    className="form-control"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Near landmark"
                  />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="6-digit pincode"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Save Address
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="text-success mb-3">Recent Orders</h5>
              {userOrders.length === 0 ? (
                <p className="text-muted mb-0">You have not placed any orders yet.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {userOrders.map((ord) => (
                    <li key={ord.orderId} className="list-group-item px-0">
                      <div className="d-flex justify-content-between">
                        <strong>{ord.bookname}</strong>
                        <span className="text-danger">Rs. {ord.price}</span>
                      </div>
                      <div className="small text-muted">
                        Order ID: {ord.orderId} &bull; {ord.paymentType}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
