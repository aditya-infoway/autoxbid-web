import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Contact from "./pages/Contact";
import FinancePartners from "./pages/FinancePartners";
import HowItWorks from "./pages/HowItWorks";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import VehicleDetail from "./pages/VehicleDetail";
import Layout from "./components/layout/Layout";
import Profile from "./pages/Profile";
import RequireBuyer from "./components/common/RequireBuyer";

const Account = lazy(() => import("./pages/Account"));
const BuyerRegistration = lazy(() => import("./pages/BuyerRegistration"));

function Toaster() {
  const [toast, setToast] = useState<{ type: string; message: string } | null>(
    null,
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setToast((e as CustomEvent).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 4000);
    };
    window.addEventListener("app-toast", onToast);
    return () => {
      window.removeEventListener("app-toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;
  return (
    <div
      role="alert"
      className={`fixed right-4 top-4 z-[100] max-w-sm rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
        toast.type === "error" ? "bg-red-600" : "bg-green-600"
      }`}
    >
      {toast.message}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/finance-partners" element={<FinancePartners />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route
            path="/login"
            element={
              <Suspense fallback={null}>
                <Account />
              </Suspense>
            }
          />
          <Route
            path="/register"
            element={
              <Suspense fallback={null}>
                <BuyerRegistration />
              </Suspense>
            }
          />
          <Route element={<RequireBuyer />}>
            <Route path="/vehicles/:id" element={<VehicleDetail />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
