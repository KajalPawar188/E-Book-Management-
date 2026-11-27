import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function LoginPage() {
  const { login, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const successMsg = location.state?.successMsg || ''

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = login(email.trim(), password)
    if (!result.ok) {
      setErrorMsg(result.message)
      return
    }
    setErrorMsg('')
    showToast(result.isAdmin ? 'Welcome Admin!' : 'Login Successfully')
    navigate(result.isAdmin ? '/admin' : '/home')
  }

  const fillDemoUser = () => {
    setEmail('user@gmail.com')
    setPassword('user123')
    setErrorMsg('')
  }

  const fillDemoAdmin = () => {
    setEmail('kajalpawar@gmail.com')
    setPassword('admin')
    setErrorMsg('')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card p-3 shadow-sm">
            <div className="card-body">
              <h3 className="text-center mb-3">Login</h3>

              {errorMsg && <h6 className="text-center text-danger mb-3">{errorMsg}</h6>}
              {successMsg && !errorMsg && (
                <h6 className="text-center text-success mb-3">{successMsg}</h6>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="loginEmail">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="loginEmail"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="loginPassword">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="loginPassword"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="text-center mt-3">
                  <button type="submit" className="btn btn-success btn-block">
                    Login
                  </button>
                  <div className="mt-2">
                    <Link to="/register">Create Account</Link>
                  </div>
                </div>
              </form>

              <hr />
              <div className="text-center small text-muted mb-2">Demo UI Quick Fill</div>
              <div className="d-flex justify-content-center" style={{ gap: '8px' }}>
                <button
                  type="button"
                  onClick={fillDemoUser}
                  className="btn btn-outline-primary btn-sm"
                >
                  User Demo
                </button>
                <button
                  type="button"
                  onClick={fillDemoAdmin}
                  className="btn btn-outline-dark btn-sm"
                >
                  Admin Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
