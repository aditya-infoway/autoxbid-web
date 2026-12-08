import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Contact from "./pages/Contact";
import FinancePartners from "./pages/FinancePartners";
import HowItWorks from "./pages/HowItWorks";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import VehicleDetail from "./pages/VehicleDetail";
import Layout from "./components/layout/Layout";

const Account = lazy(() => import("./pages/Account"));
const BuyerRegistration = lazy(() => import("./pages/BuyerRegistration"));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/finance-partners" element={<FinancePartners />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/login" element={<Suspense fallback={null}><Account /></Suspense>} />
        <Route path="/register" element={<Suspense fallback={null}><BuyerRegistration /></Suspense>} />
        <Route path="/vehicles/:id" element={<VehicleDetail />} />
      </Route>
    </Routes>
  );
}
