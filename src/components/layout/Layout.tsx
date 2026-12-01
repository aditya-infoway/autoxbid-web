import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Breadcrumb from "./Breadcrumb";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { hash, key, pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Breadcrumb />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
