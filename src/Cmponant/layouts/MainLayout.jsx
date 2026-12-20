
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./MainLayout.module.css";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className={styles.mainContent}>
      <header className={`${styles.header} no-print`}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label={sidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <Navbar />
      </header>

      {sidebarOpen && (
        <button
          type="button"
          className={`${styles.overlay} no-print`}
          onClick={closeSidebar}
          aria-label="إغلاق القائمة"
        />
      )}

      <div className={styles.layout}>
        <aside
          className={`${styles.sidebarWrapper} no-print ${
            sidebarOpen ? styles.sidebarOpen : ""
          }`}
        >
          <Sidebar onNavigate={closeSidebar} />
        </aside>

        <main className={styles.pageContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
