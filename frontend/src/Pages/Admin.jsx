import Sidebar from "../Admin/Sidebar";
import DashboardCards from "../Admin/DashboardCards";
import RecentOrders from "../Admin/RecentOrders";

function Admin() {
  return (
    <div className="d-flex">
      <Sidebar />

      <div
        className="container-fluid p-4"
        style={{ background: "#f5f7f6" }}
      >
        <DashboardCards />
        <RecentOrders />
      </div>
    </div>
  );
}

export default Admin;