import { Link, Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex flex-col gap-10 justify-center items-center w-full">
        <div className="text-xl font-bold text-blue-600">
          <Link to="/">MyBrand</Link>
        </div>
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
