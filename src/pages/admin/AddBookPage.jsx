import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'

const SAMPLE_COVERS = [
  'imge1.jpeg',
  'imges2.jpeg',
  'imge3.jpeg',
  'imge4.jpeg',
  'img5.jpeg',
  'img6.jpeg',
  'img7.jpeg',
  'img8.jpeg',
  'img9.jpeg',
  'imge10.jpeg',
  'img11.jpeg',
]

export default function AddBookPage() {
  const { currentUser, addBook } = useApp()
  const navigate = useNavigate()

  const [bookname, setBookname] = useState('')
  const [auther, setAuther] = useState('')
  const [price, setPrice] = useState('')
  const [bookCategory, setBookCategory] = useState('')
  const [statuss, setStatuss] = useState('')
  const [photoName, setPhotoName] = useState('imge1.jpeg')
  const [msg, setMsg] = useState('')

  if (!currentUser || !currentUser.isAdmin) {
    return <Navigate to="/login" replace />
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoName(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!bookCategory || !statuss) {
      setMsg('Please select Book Category and Book Status')
      return
    }
    addBook({ bookname, auther, price, bookCategory, statuss, photoName })
    setMsg('Book Add Successfully')
    setBookname('')
    setAuther('')
    setPrice('')
    setBookCategory('')
    setStatuss('')
    setTimeout(() => navigate('/admin/all-books'), 600)
  }

  return (
    <div className="container p-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="text-center text-primary mb-3">Add Books</h4>

              {msg && <h6 className="text-center text-primary mb-3">{msg}</h6>}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="addBookName">Book Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="addBookName"
                    required
                    value={bookname}
                    onChange={(e) => setBookname(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="addAuthorName">Author Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="addAuthorName"
                    required
                    value={auther}
                    onChange={(e) => setAuther(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="addPrice">Price*</label>
                  <input
                    type="number"
                    className="form-control"
                    id="addPrice"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="addCategory">Book Categories</label>
                  <select
                    className="form-control"
                    id="addCategory"
                    required
                    value={bookCategory}
                    onChange={(e) => setBookCategory(e.target.value)}
                  >
                    <option value="">---select--</option>
                    <option value="New">New Book</option>
                    <option value="Old">Old Book</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="addStatus">Book Status</label>
                  <select
                    className="form-control"
                    id="addStatus"
                    required
                    value={statuss}
                    onChange={(e) => setStatuss(e.target.value)}
                  >
                    <option value="">---select--</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="addCoverPreset">Select Sample Cover</label>
                  <select
                    className="form-control mb-2"
                    id="addCoverPreset"
                    value={photoName.startsWith('data:') ? '' : photoName}
                    onChange={(e) => setPhotoName(e.target.value || 'imge1.jpeg')}
                  >
                    {SAMPLE_COVERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="addCoverFile">Or Upload Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control-file"
                    id="addCoverFile"
                    onChange={handleFileChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Add
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
