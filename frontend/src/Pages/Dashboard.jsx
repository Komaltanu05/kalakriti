import React from "react";
import DashboardCards from "../Admin/DashboardCards";
import RecentOrders from "../Admin/RecentOrders";

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Summary Cards */}
      <DashboardCards />

      {/* Recent Orders Table */}
      <RecentOrders />
    </div>
  );
}

export default Dashboard;