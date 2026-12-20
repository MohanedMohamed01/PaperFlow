
import { useState } from "react";
import { useData } from "../../../context/context";
import styles from "./PaperTypes.module.css";

import {
  Package,
  Plus,
  Search,
  Pencil,
  Power,
  X,
} from "lucide-react";

function PaperTypes() {
  const { paperTypes, setPaperTypes } = useData();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function openAddForm() {
    setEditingId(null);
    setFormData({ name: "", description: "" });
    setShowForm(true);
  }

  function openEditForm(type) {
    setEditingId(type.id);
    setFormData({
      name: type.name,
      description: type.description || "",
    });
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const normalizedName = formData.name.trim().toLowerCase();

    const duplicate = paperTypes.some(
      (type) =>
        type.name.trim().toLowerCase() === normalizedName &&
        type.id !== editingId
    );

    if (duplicate) {
      alert("نوع الورقيات ده موجود بالفعل");
      return;
    }

    if (editingId) {
      setPaperTypes(
        paperTypes.map((type) =>
          type.id === editingId
            ? { ...type, ...formData }
            : type
        )
      );
    } else {
      const newType = {
        id: Date.now(),
        ...formData,
        isActive: true,
      };

      setPaperTypes([...paperTypes, newType]);
    }

    setShowForm(false);
  }

  function toggleStatus(id) {
    setPaperTypes(
      paperTypes.map((type) =>
        type.id === id
          ? { ...type, isActive: !type.isActive }
          : type
      )
    );
  }

  const filteredTypes = paperTypes.filter((type) =>
    type.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCount = paperTypes.filter(
    (type) => type.isActive
  ).length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2>أنواع الورقيات</h2>
          <p>إدارة وتصنيف أنواع الورقيات التي تشتريها الشركة</p>
        </div>

        <button className={styles.addButton} onClick={openAddForm}>
          <Plus size={18} />
          إضافة نوع جديد
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <Package size={25} />
          <div>
            <p>إجمالي الأنواع</p>
            <h3>{paperTypes.length}</h3>
          </div>
        </div>

        <div className={styles.statCard}>
          <Package size={25} />
          <div>
            <p>الأنواع النشطة</p>
            <h3>{activeCount}</h3>
          </div>
        </div>
      </div>

      <div className={styles.contentCard}>
        <div className={styles.searchBox}>
          <Search size={19} />
          <input
            type="text"
            placeholder="ابحث عن نوع ورقيات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredTypes.length > 0 ? (
          <div className={styles.tableWrapper}>
            <table>
              <thead>
                <tr>
                  <th>اسم النوع</th>
                  <th>الوصف</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {filteredTypes.map((type) => (
                  <tr key={type.id}>
                    <td>{type.name}</td>
                    <td>{type.description || "—"}</td>
                    <td>
                      <span
                        className={
                          type.isActive
                            ? styles.active
                            : styles.inactive
                        }
                      >
                        {type.isActive ? "نشط" : "غير نشط"}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <button
                          className={styles.editButton}
                          onClick={() => openEditForm(type)}
                          title="تعديل"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className={styles.statusButton}
                          onClick={() => toggleStatus(type.id)}
                          title="تغيير الحالة"
                        >
                          <Power size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Package size={40} />
            <h3>لا توجد أنواع ورقيات</h3>
            <p>أضف أول نوع ورقيات ليظهر هنا</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3>
                {editingId ? "تعديل نوع الورقيات" : "إضافة نوع جديد"}
              </h3>

              <button
                className={styles.closeButton}
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>اسم النوع *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="مثال: كرتون"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>الوصف</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="وصف مختصر لنوع الورقيات"
                  rows="3"
                />
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.addButton}>
                  حفظ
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

export default PaperTypes;
