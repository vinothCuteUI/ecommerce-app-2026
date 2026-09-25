import { createBrowserRouter } from "react-router-dom";
import Login from "../features/auth/login/Login";
import ErrorPage from "../pages/ErrorPage";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/home/Home";
import Products from "../pages/products/Products";
import ProductDetails from "../pages/products/ProductDetails";
import ProtectedRoute from "./ProtectedRoute";
import CartPage from "../pages/cart/CartPage";
import Orders from "../pages/orders/Orders";
import Payment from "../pages/payment/Payment";
import ProductListingPage from "../pages/products/ProductListingPage";


const router = createBrowserRouter([
  {
    path:"/login",
    element: <Login />,
    errorElement: <ErrorPage />
  },
  {
    path:"/",
    element:<MainLayout />,
    errorElement: <ErrorPage />,
    children:[
       // ---- Public pages: anyone can browse and add to cart ----
      { index: true, element: <Home /> },
      { path: "products", element: <Products />},
      { path: "product-list", element: <ProductListingPage />},
      {
        path: "products/:productId",
        element: <ProductDetails />
      },
       // ---- Auth-only pages ----
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "orders",
        element: (
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        ),
      },
      {
        path: "payment",
        element: (
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        ),
      },
    ]
  }
]);

export default router;