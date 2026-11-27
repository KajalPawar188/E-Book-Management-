import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function RegisterPage() {
  const { register } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    agreed: false,
  })
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = register(form)
    if (!res.ok) {
      setFeedback({ type: 'danger', text: res.message })
      return
    }
    navigate('/login', { state: { successMsg: res.message } })
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card p-2 shadow-sm">
            <div className="card-body">
              <h4 className="text-center text-primary mb-3">Register Page</h4>

              {feedback.text && (
                <h6 className={`text-center text-${feedback.type} mb-3`}>
                  {feedback.text}
                </h6>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="regName">Enter Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="regName"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="regEmail">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="regEmail"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="regPhone">Phone No.</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="regPhone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="regPassword">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="regPassword"
                    name="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="regAgree"
                    name="agreed"
                    checked={form.agreed}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="regAgree">
                    Agree Terms &amp; Condition
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Submit
                </button>
              </form>

              <div className="text-center mt-3">
                <span className="small">Already have an account? </span>
                <Link to="/login" className="small">
                  Login here
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
