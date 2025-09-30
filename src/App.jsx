import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import YupLogin from "./pages/auth/YupLogin";
import Task from "./pages/Task";
import Store from "./pages/Store";
function App() {
  return (
    <div className="min-h-screen flex flex-col text-gray-800">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="task" element={<Task />} />
              <Route path="store" element={<Store />} />
            </Route>

            <Route path="/auth" element={<AuthLayout />}>
              <Route path="login" element={<Login />} />
              <Route path="yup-login" element={<YupLogin />} />
            </Route>
          </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
