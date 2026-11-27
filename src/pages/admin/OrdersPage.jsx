import { Navigate } from 'react-router-dom'
import { useApp } from '../../context/useApp'

export default function OrdersPage() {
  const { currentUser, orders } = useApp()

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
              <th scope="col">Order Id</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Address</th>
              <th scope="col">Ph. No</th>
              <th scope="col">Book Name</th>
              <th scope="col">Author</th>
              <th scope="col">Price</th>
              <th scope="col">Payment Type</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((ord) => (
              <tr key={ord.orderId}>
                <th scope="row">{ord.orderId}</th>
                <td>{ord.userName}</td>
                <td>{ord.email}</td>
                <td>{ord.address}</td>
                <td>{ord.phone}</td>
                <td>{ord.bookname}</td>
                <td>{ord.auther}</td>
                <td>Rs. {ord.price}</td>
                <td>{ord.paymentType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
