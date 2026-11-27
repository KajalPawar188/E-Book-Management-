import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'
import { getBookImageSrc } from '../../utils/bookImage'

export default function AllBooksPage() {
  const { currentUser, books, deleteBook } = useApp()

  if (!currentUser || !currentUser.isAdmin) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="container-fluid py-4 px-4">
      <h4 className="text-center text-success mb-4">Hello! Admin</h4>

      <div className="table-responsive bg-white shadow-sm rounded">
        <table className="table table-striped mb-0">
          <thead className="thead-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Image</th>
              <th scope="col">Book Name</th>
              <th scope="col">Author</th>
              <th scope="col">Price</th>
              <th scope="col">Categories</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b.bookid}>
                <td>{b.bookid}</td>
                <td>
                  <img
                    src={getBookImageSrc(b.photoName)}
                    alt={b.bookname}
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                  />
                </td>
                <td>{b.bookname}</td>
                <td>{b.auther}</td>
                <td>Rs. {b.price}</td>
                <td>{b.bookCategory}</td>
                <td>
                  <span
                    className={`badge ${
                      b.statuss === 'Active' ? 'badge-success' : 'badge-secondary'
                    }`}
                  >
                    {b.statuss}
                  </span>
                </td>
                <td>
                  <div className="d-flex" style={{ gap: '8px' }}>
                    <Link
                      to={`/admin/edit-book/${b.bookid}`}
                      className="btn btn-sm btn-primary"
                    >
                      <i className="fas fa-edit" /> &nbsp;Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => deleteBook(b.bookid)}
                      className="btn btn-sm btn-danger"
                    >
                      <i className="fas fa-trash-alt" /> &nbsp;Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
