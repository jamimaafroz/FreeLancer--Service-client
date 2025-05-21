import { createBrowserRouter } from "react-router";
import MainLayouts from "../Layouts/MainLayouts";
import Home from "../pages/Home";
import ErrorPage from "../Layouts/ErrorPage";
import AddTasks from "../pages/AddTasks";
import Browse from "../pages/Browse";
import MyTasks from "../pages/MyTasks";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import PrivateRoute from "../../Routes/PrivateRoute";
import UpdateTask from "../pages/UpdateTask";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/addTasks",
        // Component: AddTasks,
        element: (
          <PrivateRoute>
            <AddTasks></AddTasks>
          </PrivateRoute>
        ),
      },
      {
        path: "/browse",
        Component: Browse,
      },
      {
        path: "/myTasks",
        // Component: MyTasks,
        element: (
          <PrivateRoute>
            <MyTasks></MyTasks>
          </PrivateRoute>
        ),
      },
      {
        path: "/updateTasks",
        // Component: MyTasks,
        element: (
          <PrivateRoute>
            <UpdateTask></UpdateTask>
          </PrivateRoute>
        ),
      },
      {
        path: "/Login",
        Component: Login,
      },
      {
        path: "/SignUp",
        Component: SignUp,
      },

      {
        path: "/*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);

export default router;
