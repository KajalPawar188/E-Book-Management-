import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/useApp'

export default function EditBookPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser, books, updateBook } = useApp()

  const book = books.find((b) => b.bookid === Number(id))

  const [bookname, setBookname] = useState(book?.bookname || '')
  const [auther, setAuther] = useState(book?.auther || '')
  const [price, setPrice] = useState(book?.price || '')
  const [statuss, setStatuss] = useState(book?.statuss || 'Active')

  if (!currentUser || !currentUser.isAdmin) {
    return <Navigate to="/login" replace />
  }

  if (!book) {
    return (
      <div className="container p-5 text-center">
        <div className="alert alert-warning">Book not found.</div>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateBook(book.bookid, { bookname, auther, price, statuss })
    navigate('/admin/all-books')
  }

  return (
    <div className="container p-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="text-center text-primary mb-3">Edit Books</h4>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="editBookName">Book Name*</label>
                  <input
                    type="text"
                    className="form-control"
                    id="editBookName"
                    required
                    value={bookname}
                    onChange={(e) => setBookname(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="editAuthorName">Author Name*</label>
                  <input
                    type="text"
                    className="form-control"
                    id="editAuthorName"
                    required
                    value={auther}
                    onChange={(e) => setAuther(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="editPrice">Price*</label>
                  <input
                    type="number"
                    className="form-control"
                    id="editPrice"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="editStatus">Book Status</label>
                  <select
                    className="form-control"
                    id="editStatus"
                    required
                    value={statuss}
                    onChange={(e) => setStatuss(e.target.value)}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Update
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
