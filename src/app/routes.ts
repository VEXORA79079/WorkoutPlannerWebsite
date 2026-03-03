import { createBrowserRouter } from "react-router";
import { Root } from "./Layout";
import { Login } from "./pages/Login";
import { AdminAuth } from "./pages/AdminAuth";
import { Landing } from "./pages/Landing";
import { Dashboard } from "./pages/Dashboard";
import { AdminDashboard } from "./pages/AdminDashboard";
import { UserPage } from "./pages/UserPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Landing,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "user",
        Component: UserPage,
      },
      {
        path: "admin",
        children: [
          {
            index: true,
            Component: AdminDashboard,
          },
          {
            path: "login",
            Component: AdminAuth,
          }
        ]
      },
    ],
  },
]);
