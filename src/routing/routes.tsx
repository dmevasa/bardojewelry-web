import React from "react";
import { createBrowserRouter } from "react-router-dom";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import Wrapper from "../layout/CommonLayout/Wrapper";
import AuthLayout from "../layout/AuthLayout/AuthLayout";
import Index from "../pages/Home/Index";
import Neckleceset from "../pages/Categeroy/Neckleceset";
import LoginPage from "../pages/auth/signIn/SignIn";
import SignUp from "../pages/auth/signup/SignUp";
import ProfileDashboard from "../pages/Wishlist/setting";
import Profile from "../pages/Wishlist/Profile";
import Order from "../pages/Wishlist/Order";
// import OrderDetails from "../pages/Wishlist/OrderDetails"; // Import OrderDetails
import Wish from "../pages/Wishlist/Wish";
import AddressManager from "../pages/Wishlist/Adressbook";
import Wallate from "../pages/Wishlist/Wallate";
import CheckoutFlow from "../pages/Addtocart/CheckoutFlow";
import ShowProduct from "../pages/Productcheck/Checktheproduct";
import NotFound from "../pages/notfound/NotFound";
import OrderDetails from "../pages/Wishlist/OrderDetails";
import ContactUs from "../pages/Contectus/ContactUs";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Wrapper />,
        children: [
          {
            path: "/",
            element: <Index />,
          },
          {
            path: "/c/:categoryname",
            element: <Neckleceset />,
          },
          {
            path: "/shopping_cart",
            element: <CheckoutFlow />,
          },
          {
            path: "/checkout/:id",
            element: <ShowProduct />,
          },
          {
            path : "/ContactUs",
            element : <ContactUs />
          },
          {
            element: <ProfileDashboard />,
            children: [
              {
                path: "profile",
                element: <Profile />,
              },
              {
                path: "orders",
                element: <Order />,
              },
              {
                path: "orders/:id",
                element: <OrderDetails />, // Added OrderDetails route
              },
              {
                path: "wishlist",
                element: <Wish />,
              },
              {
                path: "address-book",
                element: <AddressManager />,
              },
              {
                path: "wallet",
                element: <Wallate />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/auth",
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "signIn",
            element: <LoginPage />,
          },
          {
            path: "signUp",
            element: <SignUp />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);