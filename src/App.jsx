import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/Layout";
import Admin from "./pages/admin";
import Course from "./pages/Course";
import Batch from "./pages/Batch";
import Student from "./pages/Student";

export default function App() {
  const routers = createBrowserRouter([
    {
      path: "/admin",
      element: <Admin />,
    },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Dashboard />
        },
        {
          path: "/course",
          element: <Course />
        },
        {
          path: "/batch",
          element: <Batch />
        },
        {
          path: "/student",
          element: <Student />
        }
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
