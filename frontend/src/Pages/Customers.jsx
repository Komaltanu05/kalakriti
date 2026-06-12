import React from "react";

function Customers() {
  return (
    <div>
      <h2>Customers</h2>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>#ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Priya Sharma</td>
            <td>priya@gmail.com</td>
            <td>9876543210</td>
          </tr>

          <tr>
            <td>2</td>
            <td>Pooja Kumari</td>
            <td>pooja@gmail.com</td>
            <td>9123456780</td>
          </tr>

          <tr>
            <td>3</td>
            <td>Rahul Kumar</td>
            <td>rahul@gmail.com</td>
            <td>9988776655</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Customers;