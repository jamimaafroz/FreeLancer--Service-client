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
import DetailesTask from "../pages/DetailesTask";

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
        loader: () =>
          fetch("https://freelancer-service-server-rosy.vercel.app/tasks"),
        element: (
          <PrivateRoute>
            <MyTasks></MyTasks>
          </PrivateRoute>
        ),
      },
      {
        path: "/updateTasks/:id",
        loader: ({ params }) =>
          fetch(
            `https://freelancer-service-server-rosy.vercel.app/tasks/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <UpdateTask />
          </PrivateRoute>
        ),
      },

      {
        path: "/DetailsTask/:id",
        loader: ({ params }) =>
          fetch(
            `https://freelancer-service-server-rosy.vercel.app/tasks/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <DetailesTask />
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
    ],
  },
  {
    path: "/*",
    element: <ErrorPage></ErrorPage>,
  },
]);

export default router;
