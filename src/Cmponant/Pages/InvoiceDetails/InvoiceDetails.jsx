
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useData } from "../../../context/context";
import styles from "./InvoiceDetails.module.css";

function InvoiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { invoices, companySettings } = useData();

  useEffect(() => {
    if (location.state?.autoPrint) {
      const timer = setTimeout(() => {
        window.print();

        navigate(location.pathname, {
          replace: true,
          state: null,
        });
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [location.state, location.pathname, navigate]);

  const invoice = invoices.find(
    (item) => String(item.id) === id
  );

  if (!invoice) {
    return (
      <div className={styles.notFound}>
        <h2>الفاتورة غير موجودة</h2>
        <button onClick={() => navigate("/invoices")}>
          الرجوع للفواتير
        </button>
      </div>
    );
  }

  const formatNumber = (value) =>
    Number(value || 0).toLocaleString("en-US");

  const formatMoney = (value) =>
    Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className={styles.detailsPage}>
      <div className={styles.pageHeader}>
        <h2>تفاصيل الفاتورة</h2>

        <div className={styles.headerButtons}>
          <button
            className={styles.printButton}
            onClick={() => window.print()}
          >
            طباعة الفاتورة
          </button>

          <button
            className={styles.backButton}
            onClick={() => navigate("/invoices")}
          >
            الرجوع للفواتير
          </button>
        </div>
      </div>

      <div className={styles.invoiceCard}>
        {/* بيانات الشركة */}
        <div className={styles.ticketHeader}>
          <h2>
            {companySettings.companyName ||
              "AL Maha Top Paper Company"}
          </h2>

          {companySettings.phone && (
            <p>الهاتف: {companySettings.phone}</p>
          )}

          {companySettings.address && (
            <p>العنوان: {companySettings.address}</p>
          )}

          <p>إيصال استلام ووزن</p>
        </div>

        {/* بيانات الفاتورة */}
        <div className={styles.invoiceMeta}>
          <div>
            <span>رقم الفاتورة</span>
            <strong>#{invoice.invoiceNumber}</strong>
          </div>

          <div>
            <span>تاريخ الفاتورة</span>
            <strong>{invoice.date}</strong>
          </div>
        </div>

        {/* بيانات العميل والسيارة */}
        <div className={styles.sectionTitle}>
          بيانات العميل والسيارة
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span>اسم العميل</span>
            <strong>{invoice.customerName}</strong>
          </div>

          <div className={styles.infoItem}>
            <span>رقم الهاتف</span>
            <strong>{invoice.customerPhone || "غير مسجل"}</strong>
          </div>

          <div className={styles.infoItem}>
            <span>رقم السيارة</span>
            <strong>{invoice.vehicleNumber}</strong>
          </div>

          <div className={styles.infoItem}>
            <span>نوع السيارة</span>
            <strong>{invoice.vehicleType || "غير مسجل"}</strong>
          </div>

          <div className={styles.infoItem}>
            <span>نوع الورقيات</span>
            <strong>{invoice.paperTypeName}</strong>
          </div>

          <div className={styles.infoItem}>
            <span>الموظف المسؤول</span>
            <strong>{invoice.employeeName || "غير مسجل"}</strong>
          </div>
        </div>

        {/* بيانات الوزن */}
        <div className={styles.sectionTitle}>
          بيانات الوزن والحساب
        </div>

        <table className={styles.weightTable}>
          <thead>
            <tr>
              <th>البيان</th>
              <th>الوزن / القيمة</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>الوزن المحمّل</td>
              <td>{formatNumber(invoice.loadedWeight)} كجم</td>
            </tr>

            <tr>
              <td>الوزن الفارغ</td>
              <td>{formatNumber(invoice.emptyWeight)} كجم</td>
            </tr>

            <tr className={styles.netRow}>
              <td>الوزن الصافي</td>
              <td>{formatNumber(invoice.netWeight)} كجم</td>
            </tr>

            <tr>
              <td>سعر الكيلو</td>
              <td>{formatNumber(invoice.unitPrice)} جنيه</td>
            </tr>
          </tbody>
        </table>

        {/* الإجمالي */}
        <div className={styles.totalSection}>
          <span>الإجمالي المستحق</span>

          <strong>
            {formatMoney(invoice.totalAmount)} جنيه
          </strong>
        </div>

        {/* نهاية الإيصال */}
        <div className={styles.ticketFooter}>
          <div>
            <span>طريقة الدفع</span>
            <strong>نقدي</strong>
          </div>

          <div className={styles.signature}>
            توقيع المستلم: ........................
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetails;
