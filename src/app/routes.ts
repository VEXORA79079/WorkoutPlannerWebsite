import { createBrowserRouter } from "react-router";
import { Root } from "./Layout";
import { Login } from "./pages/Login";
import { AdminAuth } from "./pages/AdminAuth";
import { Landing } from "./pages/Landing";
import { Dashboard } from "./pages/Dashboard";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AdminPortals } from "./pages/AdminPortals";
import { DeployProtocol } from "./pages/DeployProtocol";
import { UpdateVideoNodes } from "./pages/UpdateVideoNodes";
import { AthleteAccessMgmt } from "./pages/AthleteAccessMgmt";
import { ScheduleGlobalSync } from "./pages/ScheduleGlobalSync";
import { UserActivitySync } from "./pages/UserActivitySync";
import { UserPage } from "./pages/UserPage";
import { ZenithMode } from "./pages/ZenithMode";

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
        path: "zenith-mode",
        Component: ZenithMode,
      },
      {
        path: "admin",
        Component: AdminDashboard,
      },
      {
        path: "admin/login",
        Component: AdminAuth,
      },
      {
        path: "admin/portals",
        Component: AdminPortals,
      },
      {
        path: "admin/portals/deploy",
        Component: DeployProtocol,
      },
      {
        path: "admin/portals/update-nodes",
        Component: UpdateVideoNodes,
      },
      {
        path: "admin/portals/athlete-mgmt",
        Component: AthleteAccessMgmt,
      },
      {
        path: "admin/portals/global-sync",
        Component: ScheduleGlobalSync,
      },
      {
        path: "admin/portals/user-activity",
        Component: UserActivitySync,
      }
    ],
  },
]);
