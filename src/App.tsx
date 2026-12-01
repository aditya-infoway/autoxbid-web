import { Route, Routes } from "react-router-dom";
import Account from "./pages/Account";
import Contact from "./pages/Contact";
import FinancePartners from "./pages/FinancePartners";
import HowItWorks from "./pages/HowItWorks";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import VehicleDetail from "./pages/VehicleDetail";
import Layout from "./components/layout/Layout";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/finance-partners" element={<FinancePartners />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/login" element={<Account key="login" />} />
        <Route path="/register" element={<Account key="register" register />} />
        <Route path="/vehicles/:id" element={<VehicleDetail />} />
      </Route>
    </Routes>
  );
}
