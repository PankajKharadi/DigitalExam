import { Outlet } from "react-router-dom";

import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

import "../css/MainLayout.css";

const MainLayout = () => {
  return (
    <div className="main-layout">

      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
};

export default MainLayout;