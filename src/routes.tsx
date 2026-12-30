// import { createBrowserRouter } from "react-router";
// import Layout from "@/pages/Layout";
// import LoginPage from "@/pages/auth/LoginPage";
// import {
//   Designation,
//   Module,
//   Feature,
//   HistoryLog,
//   AuditLog,
//   LoginLog,
//   Coupon,
//   EmailTemplate,
//   Plan,
//   UserManagement,
// } from "@/pages/admin";
// import AdminDashboard from "./pages/admin/AdminDashboard";

// const router = createBrowserRouter([
//   {
//     path: "/login",
//     element: <LoginPage />,
//   },
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         path: "admin",
//         children: [
//           {
//             path: "dashboard",
//             element: <AdminDashboard />,
//           },
//           {
//             path: "designation",
//             element: <Designation />,
//           },
//           { path: "user", element: <UserManagement /> },
//           { path: "module", element: <Module /> },
//           { path: "feature", element: <Feature /> },
//           { path: "plan", element: <Plan /> },

//           { path: "coupon", element: <Coupon /> },
//           { path: "template", element: <EmailTemplate /> },
//           {
//             path: "report",
//             children: [
//               { path: "audit", element: <AuditLog /> },
//               { path: "history", element: <HistoryLog /> },
//               { path: "login", element: <LoginLog /> },
//             ],
//           },
//         ],
//       },
//     ],
//   },
// ]);

// export default router;

import { createBrowserRouter } from "react-router";
import Layout from "@/pages/Layout";
import LoginPage from "@/pages/auth/LoginPage";
import {
  Designation,
  Module,
  Feature,
  HistoryLog,
  AuditLog,
  LoginLog,
  Coupon,
  EmailTemplate,
  Plan,
  UserManagement,
} from "@/pages/admin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { Navigate } from "react-router-dom";
import { JobProfile } from "./pages/admin/index copy";
import Industry from "./pages/admin/industry-master/Industry";
import TermPolicy from "./pages/admin/terms-policy/TermPolicy";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <LoginPage />, // Direct route to LoginPage
  },
  {
    path: "/admin/*",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />, // Redirect to dashboard if just "/admin"
      },
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "designation",
        element: <Designation />,
      },
      { path: "user", element: <UserManagement /> },
      { path: "module", element: <Module /> },
      { path: "feature", element: <Feature /> },
      { path: "plan", element: <Plan /> },
      { path: "coupon", element: <Coupon /> },
      { path: "template", element: <EmailTemplate /> },
       { path: "job-profile", element: <JobProfile /> },
          { path: "industry", element: <Industry /> },
          { path: "term-policy", element: <TermPolicy /> },
      {
        path: "report",
        children: [
          { path: "audit", element: <AuditLog /> },
          { path: "history", element: <HistoryLog /> },
          { path: "login", element: <LoginLog /> },
        ],
      },
    ],
  },
]);

export default router;
