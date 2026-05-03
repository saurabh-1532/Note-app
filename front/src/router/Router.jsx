import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import PrivateRoute from "./PrivateRoute";
import CrteateNote from "../pages/CrteateNote";
import Note from "../pages/Note";


const Router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      {
        path: "dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      {
        path: "createNote",
        element: (
          <PrivateRoute>
            <CrteateNote />
          </PrivateRoute>
        ),
      },
      {
        path: "note",
        element: (
          <PrivateRoute>
            <Note/>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default Router;
