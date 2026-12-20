
import {
  Users,
  Receipt,
  Wallet,
  Package,
  TrendingUp,
  ArrowUpRight,
  Clock,
} from "lucide-react";

import styles from "./AdminDashboard.module.css";

function AdminDashboard() {
  const stats = [
    {
      title: "إجمالي الموظفين",
      value: "12",
      icon: Users,
      color: "blue",
      note: "موظف مسجل بالنظام",
    },
    {
      title: "إجمالي الفواتير",
      value: "248",
      icon: Receipt,
      color: "gold",
      note: "فاتورة مسجلة",
    },
    {
      title: "إجمالي المشتريات",
      value: "485,600",
      icon: Wallet,
      color: "green",
      note: "جنيه مصري",
    },
    {
      title: "أنواع الورقيات",
      value: "8",
      icon: Package,
      color: "purple",
      note: "نوع مسجل بالنظام",
    },
  ];

  const activities = [
    {
      title: "تم إنشاء فاتورة شراء جديدة",
      user: "أحمد محمد",
      time: "منذ 10 دقائق",
    },
    {
      title: "تم إضافة عميل جديد",
      user: "محمد علي",
      time: "منذ 30 دقيقة",
    },
    {
      title: "تم تسجيل سيارة جديدة",
      user: "محمود حسن",
      time: "منذ ساعة",
    },
    {
      title: "تم تعديل بيانات موظف",
      user: "مدير النظام",
      time: "منذ ساعتين",
    },
  ];

  return (
    <div className={styles.adminDashboard} dir="rtl">

      <div className={styles.pageHeader}>
        <div>
          <h1>لوحة تحكم الأدمن</h1>
          <p>مرحباً بك في لوحة إدارة نظام PaperFlow</p>
        </div>

        <div className={styles.adminBadge}>
          <TrendingUp size={18} />
          <span>نظرة عامة على النظام</span>
        </div>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className={styles.statCard} key={index}>
              <div className={styles.statTop}>
                <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                  <Icon size={23} />
                </div>

                <ArrowUpRight size={19} className={styles.arrow} />
              </div>

              <h3>{stat.title}</h3>

              <strong>{stat.value}</strong>

              <p>{stat.note}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.activityCard}>
        <div className={styles.activityHeader}>
          <div>
            <h2>آخر النشاطات</h2>
            <p>متابعة أحدث العمليات داخل النظام</p>
          </div>

          <Clock size={22} />
        </div>

        <div className={styles.activityList}>
          {activities.map((activity, index) => (
            <div className={styles.activityItem} key={index}>
              <div className={styles.activityDot}></div>

              <div className={styles.activityInfo}>
                <h4>{activity.title}</h4>
                <p>بواسطة: {activity.user}</p>
              </div>

              <span>{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;
