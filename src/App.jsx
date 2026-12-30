import { Routes, Route } from "react-router-dom";
import "./App.css";
import Landingpage from "./Pages/LandingPage";

import Shop from "./Pages/Shop";
import DesignOwn from "./Pages/DesignOwn";
import Dashboard from "./Pages/Dashboard";
import Favorite from "./Pages/Favorite";
import NotFound from "./Component/NotFound";
import Orders from "./Component/Orders";
import CartSection from "./Component/Carts";
import ProductDetail from "./Pages/ProductDetail";
import AboutPage from "./Pages/AboutPage";
import Checkout from "./Pages/Checkout";
import OrderConfirmation from "./Pages/OrderConfirmation";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        {/* The studio is full screen, so it sits outside the shop layout. */}
        <Route path="dashboard/design" element={<DesignOwn />} />
        <Route path="dashboard" element={<Dashboard />}>
          <Route index element={<Shop />} />
          <Route path="favorites" element={<Favorite />} />
          <Route path="orders" element={<Orders />} />
          <Route path="cart" element={<CartSection />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmation" element={<OrderConfirmation />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>

        <Route path="*" element={<NotFound color="gray-900" />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
