import { createBrowserRouter } from "react-router";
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

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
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
        Component:Dashboard
      },
      {
        path: 'profile',
        Component:Profile
      },
      {
        path: 'agreement-request',
        Component:AgreementRequest
      },
      {
        path: 'manage-members',
        Component:ManageMembers
        
      }
      
    ]
  }

]);