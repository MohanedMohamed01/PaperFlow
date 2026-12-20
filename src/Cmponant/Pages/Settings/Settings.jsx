
import { useState } from "react";
import { useData } from "../../../context/context";

import {
  Building2,
  Phone,
  MapPin,
  Save,
  RotateCcw,
} from "lucide-react";

import styles from "./Settings.module.css";

function Settings() {
  const { companySettings, setCompanySettings } = useData();

  const [formData, setFormData] = useState(companySettings);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setCompanySettings(formData);
    setSaved(true);
  };

  const handleReset = () => {
    setFormData({
      companyName: "",
      phone: "",
      address: "",
    });

    setSaved(false);
  };

  return (
    <div className={styles.settingsPage}>
      <div className={styles.heading}>
        <div>
          <h2>إعدادات النظام</h2>
          <p>إدارة بيانات الشركة وإعدادات PaperFlow</p>
        </div>
      </div>

      <div className={styles.settingsCard}>
        <div className={styles.cardHeader}>
          <div className={styles.headerIcon}>
            <Building2 size={23} />
          </div>

          <div>
            <h3>بيانات الشركة</h3>
            <p>تعديل البيانات الأساسية الخاصة بالشركة</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>اسم الشركة</label>

              <div className={styles.inputWrapper}>
                <Building2 size={19} />

                <input
                  type="text"
                  name="companyName"
                  placeholder="أدخل اسم الشركة"
                  value={formData.companyName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>رقم الهاتف</label>

              <div className={styles.inputWrapper}>
                <Phone size={19} />

                <input
                  type="tel"
                  name="phone"
                  placeholder="أدخل رقم الهاتف"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>عنوان الشركة</label>

              <div className={styles.inputWrapper}>
                <MapPin size={19} />

                <input
                  type="text"
                  name="address"
                  placeholder="أدخل عنوان الشركة"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className={styles.formActions}>
            <button type="button" onClick={handleReset}>
              <RotateCcw size={18} />
              إعادة تعيين
            </button>

            <button type="submit">
              <Save size={18} />
              حفظ التغييرات
            </button>
          </div>

          {saved && (
            <p className={styles.successMessage}>
              تم حفظ بيانات الشركة بنجاح
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Settings;
