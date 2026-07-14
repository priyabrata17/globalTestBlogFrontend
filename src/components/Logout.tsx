import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { toast } from "sonner";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");

    toast.success("Logged out successfully");

    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 
      bg-red-500 hover:bg-red-600
      text-white px-4 py-2 rounded-xl
      font-semibold transition-all duration-300
      cursor-pointer"
    >
      <FiLogOut />
      Logout
    </button>
  );
}
