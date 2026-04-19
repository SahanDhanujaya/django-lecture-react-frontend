import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav className="p-4 bg-gray-800">
        <ul className="flex space-x-4 text-white">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/teachers">Teachers</Link>
          </li>
        </ul>
      </nav>
        <div className="p-4">
            <Outlet />
        </div>
    </div>
  );
};

export default Layout;
