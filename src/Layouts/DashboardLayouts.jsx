import { Link, Outlet, useNavigate } from "react-router";
import { FaBars, FaHome, FaUsers, FaSignOutAlt } from "react-icons/fa";
import logo from "../assets/dream-home-logo.png"
import useAuth from "../Hooks/useAuth";

const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  return (
    <div className="drawer md:drawer-open">
      {/* Drawer toggle for mobile */}
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col">
        {/* Mobile top bar */}
        <div className="w-full flex items-center justify-between bg-base-100 px-4 py-3 shadow md:hidden">
          <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-circle">
            <FaBars />
          </label>
          <Link to="/" className="text-xl font-bold text-primary">
            <img className="w-[150px]" src={logo} alt="" />
          </Link>
        </div>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-50">
        <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
        <aside className="w-64 min-h-full bg-base-200 p-5 flex flex-col justify-between">
          {/* Top logo & menu */}
          <div>
            <Link to="/" className="text-2xl font-bold text-primary mb-6 block">
             <img src={logo} alt="" />
            </Link>

            <ul className="menu space-y-2">
              <li>
                <Link to="/dashboard" className="flex items-center gap-2">
                  <FaHome /> Dashboard Home
                </Link>
              </li>
              <li>
                <Link to="profile" className="flex items-center gap-2">
                  <FaHome /> Profile
                </Link>
              </li>
              <li>
                <Link to="agreement-request" className="flex items-center gap-2">
                  <FaHome /> Agreement Request
                </Link>
              </li>
              <li>
                <Link to="manage-members" className="flex items-center gap-2">
                  <FaHome /> Manage Members
                </Link>
              </li>
              <li>
                <Link to="/dashboard/users" className="flex items-center gap-2">
                  <FaUsers /> Manage Users
                </Link>
              </li>
              {/* Add more items here */}
            </ul>
          </div>

          {/* Bottom: Logout */}
          <button
            onClick={handleLogout}
            className="btn btn-sm btn-outline btn-error mt-10"
          >
            <FaSignOutAlt className="mr-1" /> Logout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
