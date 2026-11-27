import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'
import { useApp } from '../context/useApp'

export default function HomePage() {
  const { books } = useApp()
  const activeBooks = books.filter((b) => b.statuss === 'Active')
  const recentBooks = activeBooks.slice(0, 4)
  const newBooks = activeBooks.filter((b) => b.bookCategory === 'New').slice(0, 4)
  const oldBooks = activeBooks.filter((b) => b.bookCategory === 'Old').slice(0, 4)

  return (
    <>
      <div className="container-fluid back-img">
        <h2 className="text-center text-danger hero-title">
          <i className="fa-solid fa-book" /> &nbsp;E-Book Management System
        </h2>
      </div>

      <div className="container mt-4">
        <h3 className="text-center font-weight-bold" style={{ fontSize: '36px' }}>
          Recent Book
        </h3>
        <div className="row">
          {recentBooks.map((book) => (
            <BookCard key={book.bookid} book={book} />
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/recent-books" className="btn btn-danger btn-sm text-white px-4">
            View All
          </Link>
        </div>
      </div>

      <hr className="my-5" />

      <div className="container">
        <h3 className="text-center font-weight-bold" style={{ fontSize: '36px' }}>
          New Book
        </h3>
        <div className="row">
          {newBooks.map((book) => (
            <BookCard key={book.bookid} book={book} />
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/new-books" className="btn btn-danger btn-sm text-white px-4">
            View All
          </Link>
        </div>
      </div>

      <hr className="my-5" />

      <div className="container">
        <h3 className="text-center font-weight-bold" style={{ fontSize: '36px' }}>
          Old Book
        </h3>
        <div className="row">
          {oldBooks.map((book) => (
            <BookCard key={book.bookid} book={book} />
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/old-books" className="btn btn-danger btn-sm text-white px-4">
            View All
          </Link>
        </div>
      </div>
    </>
  )
}
