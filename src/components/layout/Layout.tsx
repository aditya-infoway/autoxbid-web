import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import AppBottomNav from "./AppBottomNav";
import Breadcrumb from "./Breadcrumb";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { hash, key, pathname } = useLocation();
  const appMode = Capacitor.isNativePlatform();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className={`flex min-h-dvh flex-col ${appMode ? "app-shell" : ""}`}>
      <Header appMode={appMode} />
      <Breadcrumb />
      <main className="flex-1"><Outlet /></main>
      {appMode ? <AppBottomNav /> : <Footer />}
    </div>
  );
}
