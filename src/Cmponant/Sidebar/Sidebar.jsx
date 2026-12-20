
import styles from "./Sidebar.module.css";

import {
  LayoutDashboard,
  FilePlus,
  Receipt,
  Users,
  Truck,
  Package,
  UserCog,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../AuthContext/AuthContext";

const menuItems = [
  { title: "لوحة التحكم", icon: LayoutDashboard, path: "/" },
  { title: "فاتورة شراء جديدة", icon: FilePlus, path: "/new-invoice" },
  { title: "الفواتير", icon: Receipt, path: "/invoices" },
  { title: "العملاء", icon: Users, path: "/customers" },
  { title: "العربيات", icon: Truck, path: "/vehicles" },
  { title: "أنواع الورقيات", icon: Package, path: "/paper-types" },
  {
    title: "الموظفين",
    icon: UserCog,
    path: "/employees",
    adminOnly: true,
  },
  {
    title: "الإعدادات",
    icon: Settings,
    path: "/settings",
    adminOnly: true,
  },
];

function Sidebar({ onNavigate }) {
  const { user, isAdmin } = useAuth();

  const visibleMenuItems = menuItems.filter(
    (item) => !item.adminOnly || isAdmin
  );

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Package size={24} />
        </div>

        <div>
          <h2>Paper Flow</h2>
          <p>نظام إدارة الورقيات</p>
        </div>
      </div>

      <nav className={styles.navigation}>
        <p className={styles.sectionTitle}>القائمة الرئيسية</p>

        {visibleMenuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.title}
              end={item.path === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                `${styles.navItem} ${
                  isActive ? styles.active : ""
                }`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <p>PaperFlow System</p>
        <span>
          {user?.role === "admin" ? "مدير النظام" : "حساب موظف"}
        </span>
        <span>الإصدار 1.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;
