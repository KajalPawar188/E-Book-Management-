import BookCard from '../components/BookCard'
import { useApp } from '../context/useApp'

export default function BooksCategoryPage({ title, category }) {
  const { books, searchQuery, setSearchQuery } = useApp()

  const filtered = books.filter((b) => {
    if (b.statuss !== 'Active') return false
    if (category && b.bookCategory !== category) return false
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      b.bookname.toLowerCase().includes(q) ||
      b.auther.toLowerCase().includes(q) ||
      b.bookCategory.toLowerCase().includes(q)
    )
  })

  return (
    <div className="container-fluid py-4 px-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
        <h3 className="text-success mb-0">{title}</h3>
        {searchQuery && (
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setSearchQuery('')}
          >
            Clear search &ldquo;{searchQuery}&rdquo;
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="alert alert-info mt-4 text-center">
          No books matched your filter.
        </div>
      ) : (
        <div className="row">
          {filtered.map((book) => (
            <BookCard key={book.bookid} book={book} />
          ))}
        </div>
      )}
    </div>
  )
}
