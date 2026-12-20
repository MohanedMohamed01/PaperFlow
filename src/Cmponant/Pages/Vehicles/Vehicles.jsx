
import { useState } from "react";
import { useData } from "../../../context/context";
import styles from "./Vehicles.module.css";

import {
  Truck,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

function Vehicles() {
  const { customers, vehicles, setVehicles } = useData();

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    vehicleNumber: "",
    vehicleType: "",
    customerId: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newVehicle = {
      id: Date.now(),
      vehicleNumber: formData.vehicleNumber,
      vehicleType: formData.vehicleType,
      customerId: Number(formData.customerId),
    };

    setVehicles([...vehicles, newVehicle]);

    setFormData({
      vehicleNumber: "",
      vehicleType: "",
      customerId: "",
    });

    setShowForm(false);
  }

  function handleDelete(id) {
    setVehicles(vehicles.filter((vehicle) => vehicle.id !== id));
  }

  const filteredVehicles = vehicles.filter((vehicle) => {
    const customer = customers.find(
      (customer) => customer.id === vehicle.customerId
    );

    return (
      vehicle.vehicleNumber.includes(searchTerm) ||
      customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className={styles.vehiclesPage}>
      <div className={styles.pageHeader}>
        <div>
          <h2>إدارة العربيات</h2>
          <p>إضافة ومتابعة العربيات المرتبطة بالعملاء</p>
        </div>

        <button
          className={styles.addButton}
          onClick={() => setShowForm(true)}
          disabled={customers.length === 0}
        >
          <Plus size={18} />
          إضافة عربية جديدة
        </button>
      </div>

      <div className={styles.summaryCard}>
        <Truck size={25} />
        <div>
          <p>إجمالي العربيات</p>
          <h3>{vehicles.length}</h3>
        </div>
      </div>

      <div className={styles.vehiclesCard}>
        <div className={styles.searchBox}>
          <Search size={19} />
          <input
            type="text"
            placeholder="ابحث برقم العربية أو اسم العميل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredVehicles.length > 0 ? (
          <div className={styles.tableWrapper}>
            <table>
              <thead>
                <tr>
                  <th>رقم العربية</th>
                  <th>نوع العربية</th>
                  <th>اسم العميل</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {filteredVehicles.map((vehicle) => {
                  const customer = customers.find(
                    (item) => item.id === vehicle.customerId
                  );

                  return (
                    <tr key={vehicle.id}>
                      <td>{vehicle.vehicleNumber}</td>
                      <td>{vehicle.vehicleType}</td>
                      <td>{customer?.name || "عميل غير موجود"}</td>
                      <td>
                        <button
                          className={styles.deleteButton}
                          onClick={() => handleDelete(vehicle.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Truck size={40} />
            <h3>لا توجد عربيات</h3>
            <p>أضف أول عربية لتظهر هنا</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>إضافة عربية جديدة</h3>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>رقم العربية *</label>
                <input
                  type="text"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={handleChange}
                  placeholder="أدخل رقم العربية"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>نوع العربية *</label>
                <input
                  type="text"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  placeholder="مثال: نصف نقل، نقل ثقيل"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>العميل التابع له العربية *</label>
                <select
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleChange}
                  required
                >
                  <option value="">اختر العميل</option>

                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.addButton}>
                  حفظ العربية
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

export default Vehicles;
