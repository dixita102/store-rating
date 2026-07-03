import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        ⭐ Store Rating
      </h1>

      <nav className="space-y-4">
        <Link
          to="/admin"
          className="block p-3 rounded-lg hover:bg-slate-700"
        >
          📊 Dashboard
        </Link>

        <Link
          to="/admin"
          className="block p-3 rounded-lg hover:bg-slate-700"
        >
          👥 Users
        </Link>

        <Link
          to="/admin"
          className="block p-3 rounded-lg hover:bg-slate-700"
        >
          🏪 Stores
        </Link>

        <button
          onClick={handleLogout}
          className="w-full mt-10 bg-red-600 hover:bg-red-700 p-3 rounded-lg"
        >
          Logout
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;