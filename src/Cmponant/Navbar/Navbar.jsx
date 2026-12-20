
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/context";
import { useAuth } from "../AuthContext/AuthContext";
import {
  Search,
  Bell,
  UserRound,
  LogOut,
} from "lucide-react";
import styles from "./Navbar.module.css";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const { customers, vehicles, invoices, paperTypes } = useData();

  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const query = searchTerm.trim().toLowerCase();

  const searchResults = query
    ? [
        ...customers
          .filter(
            (customer) =>
              customer.name?.toLowerCase().includes(query) ||
              customer.phone?.toLowerCase().includes(query)
          )
          .map((customer) => ({
            id: `customer-${customer.id}`,
            title: customer.name,
            description: customer.phone || "عميل",
            type: "عميل",
            path: "/customers",
          })),

        ...vehicles
          .filter((vehicle) =>
            vehicle.vehicleNumber?.toLowerCase().includes(query)
          )
          .map((vehicle) => ({
            id: `vehicle-${vehicle.id}`,
            title: vehicle.vehicleNumber,
            description: vehicle.vehicleType || "عربية",
            type: "عربية",
            path: "/vehicles",
          })),

        ...invoices
          .filter(
            (invoice) =>
              String(invoice.invoiceNumber || "")
                .toLowerCase()
                .includes(query) ||
              invoice.customerName?.toLowerCase().includes(query)
          )
          .map((invoice) => ({
            id: `invoice-${invoice.id}`,
            title: `فاتورة رقم ${invoice.invoiceNumber}`,
            description: invoice.customerName,
            type: "فاتورة",
            path: `/invoices/${invoice.id}`,
          })),
      ].slice(0, 8)
    : [];

  const today = new Date();

  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const notifications = [];

  if (!invoices.some((invoice) => invoice.date === todayDate)) {
    notifications.push("لا توجد فواتير مسجلة اليوم");
  }

  if (customers.length === 0) {
    notifications.push("لا يوجد عملاء مسجلون في النظام");
  }

  if (!paperTypes.some((paper) => paper.isActive)) {
    notifications.push("لا توجد أنواع ورقيات نشطة");
  }

  const handleResultClick = (path) => {
    navigate(path);
    setSearchTerm("");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.pageInfo}>
        <h1>لوحة التحكم</h1>
        <p>مرحبًا بك في نظام Paper Flow</p>
      </div>

      <div className={styles.actions}>
        {/* البحث */}
        <div className={styles.searchContainer}>
          <div className={styles.searchBox}>
            <Search size={18} />

            <input
              type="text"
              placeholder="ابحث في النظام..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {query && (
            <div className={styles.searchResults}>
              {searchResults.length > 0 ? (
                searchResults.map((result) => (
                  <button
                    key={result.id}
                    className={styles.searchResult}
                    onClick={() => handleResultClick(result.path)}
                  >
                    <div>
                      <strong>{result.title}</strong>
                      <span>{result.description}</span>
                    </div>

                    <small>{result.type}</small>
                  </button>
                ))
              ) : (
                <p className={styles.noResults}>
                  لا توجد نتائج مطابقة
                </p>
              )}
            </div>
          )}
        </div>

        {/* الإشعارات */}
        <div className={styles.notificationContainer}>
          <button
            className={styles.notification}
            onClick={() => setShowNotifications((prev) => !prev)}
          >
            <Bell size={20} />

            {notifications.length > 0 && (
              <span className={styles.notificationBadge}>
                {notifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className={styles.notificationDropdown}>
              <h3>الإشعارات</h3>

              {notifications.length > 0 ? (
                notifications.map((notification, index) => (
                  <div
                    key={index}
                    className={styles.notificationItem}
                  >
                    {notification}
                  </div>
                ))
              ) : (
                <p className={styles.noNotifications}>
                  لا توجد إشعارات حاليًا
                </p>
              )}
            </div>
          )}
        </div>

        {/* بيانات المستخدم */}
        <div className={styles.userInfo}>
          <div className={styles.userIcon}>
            <UserRound size={20} />
          </div>

          <div className={styles.userDetails}>
            <h3>{user?.name || "المستخدم"}</h3>
            <span>
              {user?.role === "admin" ? "Admin" : "Employee"}
            </span>
          </div>
        </div>

        {/* تسجيل الخروج */}
        <button
          type="button"
          className={styles.logoutButton}
          onClick={handleLogout}
          title="تسجيل الخروج"
        >
          <LogOut size={19} />
          <span>خروج</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
