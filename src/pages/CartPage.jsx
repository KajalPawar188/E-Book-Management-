import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function CartPage() {
  const { currentUser, cart, removeFromCart, placeOrder } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    userName: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.adress || '',
    landmark: currentUser?.landmark || '',
    city: '',
    state: '',
    pincode: currentUser?.pincode || '',
    paymentType: 'Cash On Delivery',
  })

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (cart.length === 0) return
    const fullAddress = [form.address, form.landmark, form.city, form.state, form.pincode]
      .filter(Boolean)
      .join(', ')
    placeOrder({
      userName: form.userName,
      email: form.email,
      phone: form.phone,
      address: fullAddress,
      paymentType: form.paymentType,
    })
    navigate('/home')
  }

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card bg-white shadow-sm">
            <div className="card-body">
              <h3 className="text-center text-success mb-3">Your Selected Items</h3>

              {cart.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted">Your cart is empty.</p>
                  <Link to="/" className="btn btn-primary btn-sm">
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Book Name</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.cid}>
                          <td>{item.bookname}</td>
                          <td>{item.auther}</td>
                          <td>Rs. {item.price}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-sm btn-danger"
                              onClick={() => removeFromCart(item.cid)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <th colSpan="2">Total Price</th>
                        <th colSpan="2" className="text-danger">
                          Rs. {totalPrice}
                        </th>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card bg-white shadow-sm">
            <div className="card-body">
              <h3 className="text-center text-success mb-3">Your Details for Order</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Name</label>
                    <input
                      type="text"
                      name="userName"
                      className="form-control"
                      required
                      value={form.userName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      required
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      className="form-control"
                      required
                      value={form.address}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Landmark</label>
                    <input
                      type="text"
                      name="landmark"
                      className="form-control"
                      value={form.landmark}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      required
                      value={form.city}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      className="form-control"
                      required
                      value={form.state}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Pin code</label>
                    <input
                      type="text"
                      name="pincode"
                      className="form-control"
                      required
                      value={form.pincode}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Payment Mode</label>
                  <select
                    name="paymentType"
                    className="form-control"
                    value={form.paymentType}
                    onChange={handleChange}
                  >
                    <option value="Cash On Delivery">Cash On Delivery</option>
                    <option value="Online Payment">Online Payment</option>
                  </select>
                </div>

                <div className="text-center d-flex justify-content-center" style={{ gap: '10px' }}>
                  <button
                    type="submit"
                    className="btn btn-warning"
                    disabled={cart.length === 0}
                  >
                    Order Now
                  </button>
                  <Link to="/" className="btn btn-success">
                    Continue Shopping
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
