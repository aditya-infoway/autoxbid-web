import { lazy } from "react";
import { Toaster } from "sonner";
import { Route, Routes } from "react-router-dom";
import Contact from "./pages/Contact";
import FinancePartners from "./pages/FinancePartners";
import HowItWorks from "./pages/HowItWorks";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import VehicleDetail from "./pages/VehicleDetail";
import Layout from "./components/layout/Layout";
import BuyerLayout from "./components/layout/BuyerLayout";
import RequireBuyer from "./components/common/RequireBuyer";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Wishlist";

const Account = lazy(() => import("./pages/Account"));
const BuyerRegistration = lazy(() => import("./pages/BuyerRegistration"));

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));

export default function App() {
  return (
    <WishlistProvider>
      <Toaster
        position="top-right"
        richColors
        closeButton
        visibleToasts={3}
        offset={{
          top: "calc(1.25rem + env(safe-area-inset-top, 0px))",
          right: 20,
        }}
        mobileOffset={{
          top: "calc(0.75rem + env(safe-area-inset-top, 0px))",
          left: 12,
          right: 12,
        }}
        toastOptions={{ closeButtonAriaLabel: "Dismiss notification" }}
        style={{ zIndex: 100 }}
      />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/finance-partners" element={<FinancePartners />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/login" element={<Account />} />
          <Route path="/register" element={<BuyerRegistration />} />
          <Route element={<RequireBuyer />}>
            <Route path="/vehicles/:id" element={<VehicleDetail />} />
            <Route element={<BuyerLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </WishlistProvider>
  );
}
