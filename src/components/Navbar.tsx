import { NavLink, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        📝 MyBlog
      </div>
      <div className="flex gap-4">
        <NavLink
          to="/"
          className={({ isActive }: { isActive: boolean }) =>
            `hover:underline ${isActive ? "font-bold underline" : ""}`
          }
        >
          Trang chủ
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }: { isActive: boolean }) =>
            `hover:underline ${isActive ? "font-bold underline" : ""}`
          }
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
