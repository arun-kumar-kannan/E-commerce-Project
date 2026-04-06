import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrderPage } from "./pages/OrderPage";
import { TrackingPage } from "./pages/TrackingPage";
import "./App.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="Checkout" element={<CheckoutPage />} />
        <Route path="Order" element={<OrderPage />} />
        <Route path="Tracking" element={<TrackingPage />} />
      </Routes>
    </>
  );
}

export default App;
