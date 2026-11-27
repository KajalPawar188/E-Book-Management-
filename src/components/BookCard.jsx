import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { getBookImageSrc } from '../utils/bookImage'

export default function BookCard({ book }) {
  const { currentUser, addToCart } = useApp()
  const navigate = useNavigate()
  const isOld = book.bookCategory === 'Old'

  const handleAddCart = () => {
    if (!currentUser) {
      navigate('/login')
      return
    }
    addToCart(book)
  }

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mt-4">
      <div className="card crd-ho book-card">
        <div className="card-body text-center d-flex flex-column align-items-center">
          <img
            alt={book.bookname}
            src={getBookImageSrc(book.photoName)}
            className="book-cover-img"
            onError={(e) => {
              e.currentTarget.src = '/book/imge1.jpeg'
            }}
          />
          <p className="p1">{book.bookname}</p>
          <p className="p2">{book.auther}</p>
          <p>Categories: {book.bookCategory}</p>

          <div className="book-actions mt-auto">
            {!isOld && (
              <button
                type="button"
                onClick={handleAddCart}
                className="btn btn-danger btn-sm"
              >
                <i className="fas fa-cart-plus" /> &nbsp;Add Cart
              </button>
            )}
            <Link to={`/book/${book.bookid}`} className="btn btn-success btn-sm">
              View Details
            </Link>
            <span className="btn btn-danger btn-sm">
              <i className="fas fa-rupee-sign" /> {book.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
