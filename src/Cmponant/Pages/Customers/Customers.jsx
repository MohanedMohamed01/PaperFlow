
import { useState, useEffect } from "react";
import { useData } from "../../../context/context";
import styles from "./Customers.module.css";
import {
  Search,
  UserPlus,
  Users,
  X,
  Trash2,
} from "lucide-react";

function Customers() {
  const { customers, setCustomers, paperTypes } = useData();
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [notification, setNotification] = useState(null);

useEffect(() => {
  if (!notification) return;

  const timer = setTimeout(() => {
    setNotification(null);
  }, 3000);

  return () => clearTimeout(timer);
}, [notification]);

 const [formData, setFormData] = useState({
  name: "",
  phone: "",
  address: "",
  notes: "",
  paperTypeIds: [],
});

  

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handlePaperTypeChange(id) {
  setFormData((prev) => {
    const alreadySelected = prev.paperTypeIds.includes(id);

    return {
      ...prev,
      paperTypeIds: alreadySelected
        ? prev.paperTypeIds.filter((typeId) => typeId !== id)
        : [...prev.paperTypeIds, id],
    };
  });
}

 
function handleSubmit(e) {
  e.preventDefault();

  const newName = formData.name.trim().toLowerCase();
  const newPhone = formData.phone.replace(/\s/g, "");

  // التحقق من وجود العميل بنفس الاسم
  const existingCustomerByName = customers.find(
    (customer) =>
      customer.name.trim().toLowerCase() === newName
  );

  // التحقق من وجود العميل بنفس رقم الهاتف
  const existingCustomerByPhone = customers.find(
    (customer) =>
      customer.phone.replace(/\s/g, "") === newPhone
  );

  // لو الاسم موجود بالفعل
  if (existingCustomerByName) {
    setNotification({
      message: `العميل "${existingCustomerByName.name}" موجود بالفعل`,
      type: "error",
    });
    return;
  }

  // لو رقم الهاتف موجود بالفعل
  if (existingCustomerByPhone) {
    setNotification({
      message: `رقم الهاتف مسجل بالفعل باسم ${existingCustomerByPhone.name}`,
      type: "error",
    });
    return;
  }

  const newCustomer = {
    id: Date.now(),
    ...formData,
    name: formData.name.trim(),
    phone: newPhone,
  };

  setCustomers([...customers, newCustomer]);

  setFormData({
    name: "",
    phone: "",
    address: "",
    notes: "",
    paperTypeIds: [],
  });

  setShowForm(false);

  setNotification({
    message: "تم إضافة العميل بنجاح",
    type: "success",
  });
}




  function handleDelete(id) {
    setCustomers(
      customers.filter((customer) => customer.id !== id)
    );
  }

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div className={styles.customersPage}>
  
      <div className={styles.pageHeader}>
        <div>
          <h2>إدارة العملاء</h2>
          <p>إضافة ومتابعة بيانات العملاء المسجلين</p>
        </div>

        <button
          className={styles.addButton}
          onClick={() => setShowForm(true)}
        >
          <UserPlus size={18} />
          إضافة عميل جديد
        </button>
      </div>

      <div className={styles.summaryCard}>
        <div className={styles.summaryIcon}>
          <Users size={24} />
        </div>

        <div>
          <p>إجمالي العملاء</p>
          <h3>{customers.length}</h3>
        </div>
      </div>

      <div className={styles.customersCard}>
        <div className={styles.searchBox}>
          <Search size={19} />

          <input
            type="text"
            placeholder="ابحث باسم العميل أو رقم الهاتف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredCustomers.length > 0 ? (
          <div className={styles.tableWrapper}>
            <table className={styles.customersTable}>
              <thead>
                <tr>
                  <th>اسم العميل</th>
                  <th>رقم الهاتف</th>
                  <th>العنوان</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.address || "—"}</td>
                    <td>
                      <button
                        className={styles.deleteButton}
                        onClick={() => handleDelete(customer.id)}
                        title="حذف العميل"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Users size={40} />
            <h3>لا يوجد عملاء</h3>
            <p>أضف أول عميل ليظهر هنا</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <div>
                <h3>إضافة عميل جديد</h3>
                <p>أدخل بيانات العميل الأساسية</p>
              </div>

              <button
                className={styles.closeButton}
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label>اسم العميل *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="أدخل اسم العميل"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>رقم الهاتف *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="أدخل رقم الهاتف"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>العنوان</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="أدخل العنوان"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>ملاحظات</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="أي ملاحظات إضافية..."
                    rows="3"
                  />
                </div>

                <div className={styles.formGroup}>
             <label>أنواع الورقيات التي يتعامل فيها العميل *</label>

             <div className={styles.paperTypesList}>
               {paperTypes.filter((type) => type.isActive).map((type) => (
                 <label key={type.id} className={styles.paperTypeOption}>
                   <input
                     type="checkbox"
                     checked={formData.paperTypeIds.includes(type.id)}
                     onChange={() => handlePaperTypeChange(type.id)}
                   />

                   <span>{type.name}</span>
                 </label>
               ))}
             </div>
           
             {paperTypes.filter((type) => type.isActive).length === 0 && (
               <p>لا توجد أنواع ورقيات نشطة. أضف نوعًا أولًا.</p>
             )}
            </div>

            {notification && (
    <div
      className={`${styles.notification} ${
        notification.type === "success"
          ? styles.successNotification
          : styles.errorNotification
      }`}
    >
      <span>{notification.message}</span>

      <button
        type="button"
        onClick={() => setNotification(null)}
      >
        ×
      </button>
    </div>
  )}


              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.addButton}>
                  حفظ العميل
                </button>

                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={() => setShowForm(false)}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
