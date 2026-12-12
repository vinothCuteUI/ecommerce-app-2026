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
import OrderDetail from "../features/product/order/OrderDetail";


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
        path: "product-detail",
        element: <ProductDetails />
      },
       // ---- Auth-only pages ----
      {
        path: "cart",
        element: (
            <CartPage />
        ),
      },
      {
        path: "orders",
        element: (
          // <ProtectedRoute>
            <Orders />
          // </ProtectedRoute>
        ),
      },
      {
        path: "order-tracking/:orderId",
        element: (
          // <ProtectedRoute>
            <OrderDetail />
          // </ProtectedRoute>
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
], {
  // The site lives under /ecommerce-app-2026/ on GitHub Pages (see `base` in vite.config.ts).
  basename: import.meta.env.BASE_URL,
});

export default router;