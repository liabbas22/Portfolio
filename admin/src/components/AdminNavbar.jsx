import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success('Admin Logout Successfully!')
    navigate("/login");
  };

  return (
    <div className="h-16 flex items-center justify-between px-3 md:px-6
      border-b border-gray-700 bg-dark"
    >
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">
        </span>
        <FaUserCircle className="text-4xl text-primary cursor-pointer" />
      </div>
      <button
        className="text-sm px-4 py-1.5 rounded-lg border border-primary text-primary
        hover:bg-primary hover:text-dark transition-all font-medium"
        onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default AdminNavbar;
