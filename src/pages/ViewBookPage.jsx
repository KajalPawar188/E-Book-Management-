import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { getBookImageSrc } from '../utils/bookImage'

export default function ViewBookPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { books, currentUser, addToCart } = useApp()

  const book = books.find((b) => b.bookid === Number(id))

  if (!book) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-warning">Book not found.</div>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    )
  }

  const isOld = book.bookCategory === 'Old'

  const handleAddCart = () => {
    if (!currentUser) {
      navigate('/login')
      return
    }
    addToCart(book)
  }

  return (
    <div className="container mt-5 pt-3">
      <div className="row bg-white shadow-sm rounded">
        <div className="col-md-6 text-center p-5 border-right">
          <img
            src={getBookImageSrc(book.photoName)}
            alt={book.bookname}
            style={{ height: '240px', width: '180px', objectFit: 'cover' }}
            className="rounded shadow-sm"
            onError={(e) => {
              e.currentTarget.src = '/book/imge1.jpeg'
            }}
          />
          <h4 className="mt-4">
            Book Name: <span className="text-success">{book.bookname}</span>
          </h4>
          <h4>
            Author Name: <span className="text-success">{book.auther}</span>
          </h4>
          <h4>
            Category: <span className="text-success">{book.bookCategory}</span>
          </h4>
        </div>

        <div className="col-md-6 text-center p-5 d-flex flex-column justify-content-center">
          <h2 className="mb-3">{book.bookname}</h2>

          {isOld && (
            <div className="mb-3">
              <h5 className="text-primary">Contact To Seller</h5>
              <h5 className="text-primary">
                <i className="fas fa-envelope" /> &nbsp;Email: {book.email}
              </h5>
            </div>
          )}

          <div className="row my-3">
            <div className="col-4 text-center text-danger p-2">
              <i className="fas fa-money-bill-wave fa-2x mb-2" />
              <p className="mb-0 small font-weight-bold">Cash On Delivery</p>
            </div>
            <div className="col-4 text-center text-danger p-2">
              <i className="fas fa-undo-alt fa-2x mb-2" />
              <p className="mb-0 small font-weight-bold">Return Available</p>
            </div>
            <div className="col-4 text-center text-danger p-2">
              <i className="fas fa-truck-moving fa-2x mb-2" />
              <p className="mb-0 small font-weight-bold">Free Shipping</p>
            </div>
          </div>

          <div className="text-center p-3 d-flex justify-content-center" style={{ gap: '12px' }}>
            {isOld ? (
              <Link to="/" className="btn btn-success">
                <i className="fas fa-cart-plus" /> &nbsp;Continue Shopping
              </Link>
            ) : (
              <button type="button" onClick={handleAddCart} className="btn btn-primary">
                <i className="fas fa-cart-plus" /> &nbsp;Add Cart
              </button>
            )}
            <span className="btn btn-danger">
              <i className="fas fa-rupee-sign" /> {book.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
