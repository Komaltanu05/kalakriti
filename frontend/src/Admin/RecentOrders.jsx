import React from "react";

function RecentOrders() {
  return (
    <div
      className="card shadow mt-4 p-3"
      style={{
        width: "1550px",
        minHeight: "320px",
        margin: "20px auto"
      }}
    >
      <h4>Recent Orders</h4>

      <table className="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>#ORD101</td>
            <td>Priya Sharma</td>
            <td>Delivered</td>
          </tr>

          <tr>
            <td>#ORD102</td>
            <td>Pooja Kumari</td>
            <td>Processing</td>
          </tr>

          <tr>
            <td>#ORD103</td>
            <td>Rahul Kumar</td>
            <td>Shipped</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default RecentOrders;