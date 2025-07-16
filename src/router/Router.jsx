import { createBrowserRouter } from "react-router-dom";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../pages/MainPages/Home";
import Login from "../pages/AuthPages/Login";
import Register from "../pages/AuthPages/Register";
import AuthLayouts from "../Layouts/AuthLayouts";
import Apartment from "../pages/MainPages/Apartment";
import DashboardLayout from "../Layouts/DashboardLayouts";
import Dashboard from "../pages/DashboardPages/Dashboard";
import Profile from "../pages/DashboardPages/Profile";
import AgreementRequest from "../pages/DashboardPages/AgreementRequest";
import ManageMembers from "../pages/DashboardPages/ManageMembers";
import AdminPrivateRoute from "../Components/PrivateRoute/AdminPrivateRoute";
import MakeAnnouncement from "../pages/DashboardPages/MakeAnnouncement";
import AddCoupon from "../pages/DashboardPages/AddCoupon";
import Announcement from "../pages/DashboardPages/Announcement";
import MakePayment from "../pages/DashboardPages/MakePayment";
import PaymentsHistory from "../pages/DashboardPages/PaymentsHistory";
import MemberPrivateRoute from "../Components/PrivateRoute/MemberPrivateRoute";
import Error from "../Components/SharedComponents/Error";
import Forbidden from "../Components/SharedComponents/Forbiden";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    errorElement:<Error></Error>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'apartment',
        Component: Apartment
      }
    ]
  },
  {
    path: '/forbidden',
    Component:Forbidden,
   },
  
  {
    path: '/',
    Component: AuthLayouts,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      }
    ]
  },
  {
    path: '/dashboard',
    element: <DashboardLayout></DashboardLayout>,
    children: [
      {
        index: true,
        Component:Profile
      },
      {
        path: 'agreement-request',
        element:<AdminPrivateRoute><AgreementRequest></AgreementRequest></AdminPrivateRoute>
      },
      {
        path: 'manage-members',
        element: <AdminPrivateRoute><ManageMembers></ManageMembers></AdminPrivateRoute>
        
      },
      {
        path: 'make-announcement',
        element:<AdminPrivateRoute><MakeAnnouncement></MakeAnnouncement></AdminPrivateRoute>
      },
      {
        path: 'add-coupons',
        element: <AdminPrivateRoute><AddCoupon></AddCoupon></AdminPrivateRoute>
      },
      {
        path: 'announcements',
        element: <Announcement></Announcement>
      },
      {
        path: 'make-payment',
        element:<MemberPrivateRoute><MakePayment></MakePayment></MemberPrivateRoute>
      },
      {
        path: 'payments-history',
        element:<MemberPrivateRoute><PaymentsHistory></PaymentsHistory></MemberPrivateRoute>
      }
      
    ]
  }

]);