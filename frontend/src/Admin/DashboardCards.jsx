import React from "react";

function DashboardCards() {
  return (
    <>
      <h2 className="mb-4">Welcome Back, Admin!</h2>

      <div className="row">
        <div className="col-md-3">
          <div className="card shadow p-3">
            <h6>Total Orders</h6>
            <h2>128</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h6>Total Products</h6>
            <h2>86</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h6>Customers</h6>
            <h2>342</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <h6>Revenue</h6>
            <h2>₹45,860</h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardCards;