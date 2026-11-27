import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'

export default function LogoutModal() {
  const { showLogoutModal, setShowLogoutModal, logout } = useApp()
  const navigate = useNavigate()

  if (!showLogoutModal) return null

  const handleConfirm = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="modal-backdrop-custom" role="dialog" aria-modal="true">
      <div className="modal-dialog-custom">
        <div className="modal-header">
          <h5 className="modal-title">Confirm Logout</h5>
          <button
            type="button"
            className="close"
            aria-label="Close"
            onClick={() => setShowLogoutModal(false)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="modal-body text-center py-4">
          <h4 className="mb-4">Do You Want To Logout</h4>
          <div className="d-flex justify-content-center" style={{ gap: '10px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowLogoutModal(false)}
            >
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary text-white"
              onClick={handleConfirm}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
