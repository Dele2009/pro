import { Link } from "react-router-dom";
function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-blue-600">
          <Link to="/">MyBrand</Link>
        </div>
        <nav className="space-x-6 text-sm font-medium">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link to="/shop" className="text-gray-700 hover:text-blue-600">
            Shop
          </Link>
          <Link
            to="/auth/login"
            className="text-white bg-blue-600 py-3 px-6 rounded-lg"
          >
            Login
          </Link>
          <Link
            to="/auth/yup-login"
            className="text-white bg-blue-600 py-3 px-6 rounded-lg"
          >
            Yup Login
          </Link>
          <Link
            to="/task"
            className="text-white bg-blue-600 py-3 px-6 rounded-lg"
          >
            Task App
          </Link>
          <Link
            to="/store"
            className="text-white bg-blue-600 py-3 px-6 rounded-lg"
          >
            Store
          </Link>
          {/* <a href="#" className="text-gray-700 hover:text-blue-600">
            Pricing
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Contact
          </a> */}
        </nav>
      </div>
    </header>
  );
}

export default Header;
