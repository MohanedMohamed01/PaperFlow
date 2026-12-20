
import { useData } from "../../../context/context";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext/AuthContext";

import {
  FileText,
  Scale,
  Users,
  Wallet,
} from "lucide-react";

import styles from "./Dashboard.module.css";

function Dashboard() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const { invoices, customers } = useData();

  // تنسيق الأرقام
  const formatNumber = (value) =>
    Number(value || 0).toLocaleString("en-US");

  // إجمالي الفواتير
  const totalInvoices = invoices.length;

  // إجمالي الوزن الصافي
  const totalNetWeight = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.netWeight || 0),
    0
  );

  // إجمالي قيمة الفواتير
  const totalPayments = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.totalAmount || 0),
    0
  );

  // عدد العملاء
  const totalCustomers = customers.length;

  // تاريخ اليوم
  const today = new Date();

  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // فواتير اليوم
  const todayInvoices = invoices.filter(
    (invoice) => invoice.date === todayDate
  );

  const todayInvoicesCount = todayInvoices.length;

  const todayNetWeight = todayInvoices.reduce(
    (sum, invoice) => sum + Number(invoice.netWeight || 0),
    0
  );

  const todayTotalAmount = todayInvoices.reduce(
    (sum, invoice) => sum + Number(invoice.totalAmount || 0),
    0
  );

  // الإحصائيات الأساسية
  const stats = [
    {
      title: "إجمالي فواتير الشراء",
      value: formatNumber(totalInvoices),
      description: "عدد الفواتير المسجلة",
      icon: FileText,
      color: "blue",
    },
    {
      title: "إجمالي الوزن الصافي",
      value: formatNumber(totalNetWeight),
      description: "كيلوجرام",
      icon: Scale,
      color: "green",
    },
  ];

  // إحصائيات الأدمن فقط
  if (isAdmin) {
    stats.push(
      {
        title: "إجمالي المدفوعات",
        value: formatNumber(totalPayments),
        description: "جنيه مصري",
        icon: Wallet,
        color: "orange",
      },
      {
        title: "عدد العملاء",
        value: formatNumber(totalCustomers),
        description: "عميل مسجل",
        icon: Users,
        color: "purple",
      }
    );
  }

  // ترتيب الفواتير من الأحدث للأقدم
  const recentInvoices = [...invoices]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  return (
    <div className={styles.dashboard}>
      <div className={styles.heading}>
        <div>
          <h2>مرحباً، {user?.name}</h2>
          <p>نظرة عامة على حركة شراء الورقيات</p>
        </div>
      </div>

      {/* الإحصائيات */}
      <div className={styles.statsGrid}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className={styles.statCard} key={stat.title}>
              <div className={styles.cardTop}>
                <div>
                  <p className={styles.statTitle}>
                    {stat.title}
                  </p>

                  <h3 className={styles.statValue}>
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`${styles.statIcon} ${styles[stat.color]}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p className={styles.description}>
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* ملخص حركة الشراء اليوم */}
      <div className={styles.todaySection}>
        <h2 className={styles.todayTitle}>
          ملخص حركة الشراء اليوم
        </h2>

        <div className={styles.todayGrid}>
          <div className={styles.todayCard}>
            <span>عدد فواتير اليوم</span>
            <strong>
              {formatNumber(todayInvoicesCount)}
            </strong>
          </div>

          <div className={styles.todayCard}>
            <span>الوزن الصافي اليوم</span>
            <strong>
              {formatNumber(todayNetWeight)} كجم
            </strong>
          </div>

          {isAdmin && (
            <div className={styles.todayCard}>
              <span>إجمالي قيمة اليوم</span>
              <strong>
                {formatNumber(todayTotalAmount)} ج.م
              </strong>
            </div>
          )}
        </div>
      </div>

      {/* آخر الفواتير */}
      <div className={styles.recentSection}>
        <div className={styles.sectionHeader}>
          <div>
            <h3>آخر فواتير الشراء</h3>
            <p>أحدث الفواتير المسجلة في النظام</p>
          </div>

          <button
            className={styles.viewAll}
            onClick={() => navigate("/invoices")}
          >
            عرض كل الفواتير
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.invoiceTable}>
            <thead>
              <tr>
                <th>رقم الفاتورة</th>
                <th>اسم العميل</th>
                <th>رقم السيارة</th>
                <th>نوع الورقيات</th>
                <th>الوزن الصافي</th>

                {isAdmin && <th>الإجمالي</th>}

                <th>التاريخ</th>
              </tr>
            </thead>

            <tbody>
              {recentInvoices.length > 0 ? (
                recentInvoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    onClick={() =>
                      navigate(`/invoices/${invoice.id}`)
                    }
                    className={styles.invoiceRow}
                  >
                    <td className={styles.invoiceNumber}>
                      #{invoice.invoiceNumber}
                    </td>

                    <td>{invoice.customerName}</td>
                    <td>{invoice.vehicleNumber}</td>
                    <td>{invoice.paperTypeName}</td>

                    <td>
                      {formatNumber(invoice.netWeight)} كجم
                    </td>

                    {isAdmin && (
                      <td className={styles.invoiceTotal}>
                        {formatNumber(invoice.totalAmount)} ج.م
                      </td>
                    )}

                    <td>{invoice.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={isAdmin ? 7 : 6}
                    className={styles.emptyMessage}
                  >
                    لا توجد فواتير مسجلة حتى الآن
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
