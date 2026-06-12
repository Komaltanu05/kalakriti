import React from "react";

function Orders() {
  return (
    <div>
      <h2>Orders</h2>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Status</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>#ORD101</td>
            <td>Priya Sharma</td>
            <td>Painting</td>
            <td>Delivered</td>
            <td>₹500</td>
          </tr>

          <tr>
            <td>#ORD102</td>
            <td>Pooja Kumari</td>
            <td>Handmade Pot</td>
            <td>Processing</td>
            <td>₹300</td>
          </tr>

          <tr>
            <td>#ORD103</td>
            <td>Rahul Kumar</td>
            <td>Wall Art</td>
            <td>Shipped</td>
            <td>₹800</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Orders;