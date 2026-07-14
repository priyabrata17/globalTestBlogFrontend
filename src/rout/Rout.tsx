import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import RootLayout from "../layout/rootLayout/RootLayout";
import Home from "../components/Home";
import Login from "../components/Login";
import Signup from "../components/Signup";
import CreateBlog from "../components/CreateBlog";
import Dashboard from "../components/Dashboard";
import BlogDetails from "../components/BlogDetails";
import UpdateBlog from "../components/UpdateBlog";
import NotFound from "../components/NotFound";

const PublicWrapper = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return !token ? <Outlet /> : <Navigate to={"/"} replace />;
};

const PrivateWrapper = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to={"/login"} replace />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        element: <PublicWrapper />,
        children: [
          { path: "/login", element: <Login /> },
          { path: "/register", element: <Signup /> },
        ],
      },
      {
        element: <PrivateWrapper />,
        children: [
          { path: "/create-product", element: <CreateBlog /> },
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/details/:blogId", element: <BlogDetails /> },
          { path: "/create/blog", element: <CreateBlog /> },
          { path: "/edit-blog/:blogId", element: <UpdateBlog /> },
        ],
      },
      // 404 route
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default function Routing() {
  return <RouterProvider router={router} />;
}
