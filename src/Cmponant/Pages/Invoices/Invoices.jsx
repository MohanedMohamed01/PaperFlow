
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../../context/context";
import styles from "./Invoices.module.css";

function Invoices() {
  const { invoices } = useData();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  // البحث برقم الفاتورة أو اسم العميل
  const filteredInvoices = invoices.filter((invoice) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      String(invoice.invoiceNumber).includes(search) ||
      invoice.customerName?.toLowerCase().includes(search)
    );
  });

  return (
    <div className={styles.invoicesPage}>
      {/* عنوان الصفحة */}
      <div className={styles.pageHeader}>
        <div className={styles.headerText}>
          <h2>سجل الفواتير</h2>
          <p>عرض ومتابعة فواتير الشراء المسجلة</p>
        </div>

        <div className={styles.invoiceCount}>
          عدد الفواتير: {invoices.length}
        </div>
      </div>

      {/* البحث */}
      <div className={styles.searchCard}>
        <input
          type="text"
          placeholder="ابحث برقم الفاتورة أو اسم العميل..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* جدول الفواتير */}
      <div className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>رقم الفاتورة</th>
                <th>التاريخ</th>
                <th>العميل</th>
                <th>نوع الورقيات</th>
                <th>رقم العربية</th>
                <th>الوزن الصافي</th>
                <th>سعر الكيلو</th>
                <th>الإجمالي</th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <td>
                      <button
                        type="button"
                        className={styles.invoiceNumberButton}
                        onClick={() =>
                          navigate(`/invoices/${invoice.id}`)
                        }
                      >
                        #{invoice.invoiceNumber}
                      </button>
                    </td>

                    <td>{invoice.date}</td>
                    <td>{invoice.customerName}</td>
                    <td>{invoice.paperTypeName}</td>
                    <td>{invoice.vehicleNumber}</td>

                    <td>
                      {Number(invoice.netWeight).toLocaleString("en-US")} كجم
                    </td>

                    <td>
                      {Number(invoice.unitPrice).toLocaleString("en-US")} جنيه
                    </td>

                    <td className={styles.totalAmount}>
                      {Number(invoice.totalAmount).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{" "}
                      جنيه
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className={styles.emptyState}>
                    {searchTerm
                      ? "لا توجد فواتير مطابقة للبحث"
                      : "لا توجد فواتير مسجلة حتى الآن"}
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

export default Invoices;
