
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import MainLayout from "./Cmponant/layouts/MainLayout";

import Dashboard from "./Cmponant/Pages/Dashboard/Dashboard";
import NewInvoice from "./Cmponant/Pages/NewInvoice/NewInvoice";
import Customers from "./Cmponant/Pages/Customers/Customers";
import Vehicles from "./Cmponant/Pages/Vehicles/Vehicles";
import PaperTypes from "./Cmponant/Pages/PaperTypes/PaperTypes";
import Invoices from "./Cmponant/Pages/Invoices/Invoices";
import InvoiceDetails from "./Cmponant/Pages/InvoiceDetails/InvoiceDetails";
import Employees from "./Cmponant/Pages/Employees/Employees";

import ProtectedRoute from "./Cmponant/Auth/ProtectedRoute";

// هننشئ الصفحتين دول في الخطوات القادمة
import Login from "./Cmponant/Auth/Login/Login";
import AdminDashboard from "./Cmponant/Pages/Admin/AdminDashboard/AdminDashboard";
import Settings from "./Cmponant/Pages/Settings/Settings";

const router = createBrowserRouter([
  // تسجيل الدخول
  {
    path: "/login",
    element: <Login />,
  },

  // صفحات النظام
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "new-invoice",
            element: <NewInvoice />,
          },
          {
            path: "customers",
            element: <Customers />,
          },
          {
            path: "vehicles",
            element: <Vehicles />,
          },
          {
            path: "paper-types",
            element: <PaperTypes />,
          },
          {
            path: "invoices",
            element: <Invoices />,
          },
          {
            path: "invoices/:id",
            element: <InvoiceDetails />,
          },
        ],
      },
    ],
  },

  // صفحات الأدمن
  {
  element: <ProtectedRoute allowedRoles={["admin"]} />,
  children: [
    {
      path: "/admin",
      element: <MainLayout />,
      children: [
        { index: true, element: <AdminDashboard /> },
      ],
    },
    {
      path: "/employees",
      element: <MainLayout />,
      children: [
        { index: true, element: <Employees /> },
      ],
    },
    {
      path: "/settings",
      element: <MainLayout />,
      children: [
        { index: true, element: <Settings /> },
      ],
    },
  ],
},
]);


function App() {
  return <RouterProvider router={router} />;
}

export default App;
