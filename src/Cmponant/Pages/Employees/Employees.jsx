
import { useState } from "react";
import { useData } from "../../../context/context";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  UserCheck,
  UserX,
  X,
} from "lucide-react";
import styles from "./Employees.module.css";

function Employees() {
  const { employees, setEmployees } = useData();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // تفريغ الفورم
  const resetForm = () => {
    setName("");
    setPhone("");
    setJobTitle("");
    setUsername("");
    setPassword("");
    setEditingId(null);
    setMessage("");
  };

  // إضافة أو تعديل موظف
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !name.trim() ||
      !username.trim() ||
      (!editingId && !password.trim())
    ) {
      setMessage("من فضلك أدخل البيانات المطلوبة");
      return;
    }

    const usernameExists = employees.some(
      (employee) =>
        employee.username?.toLowerCase() ===
          username.trim().toLowerCase() &&
        employee.id !== editingId
    );

    if (usernameExists) {
      setMessage("اسم المستخدم مستخدم بالفعل، اختر اسمًا آخر");
      return;
    }

    if (editingId) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingId
            ? {
                ...employee,
                name: name.trim(),
                phone: phone.trim(),
                jobTitle: jobTitle.trim(),
                username: username.trim(),
                password: password.trim()
                  ? password.trim()
                  : employee.password,
              }
            : employee
        )
      );

      setMessage("تم تعديل بيانات الموظف بنجاح");
    } else {
      const newEmployee = {
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        jobTitle: jobTitle.trim(),
        username: username.trim(),
        password: password.trim(),
        isActive: true,
      };

      setEmployees((prev) => [...prev, newEmployee]);

      setMessage("تم إضافة الموظف بنجاح");
    }

    setName("");
    setPhone("");
    setJobTitle("");
    setUsername("");
    setPassword("");
    setEditingId(null);
  };

  // تجهيز بيانات الموظف للتعديل
  const handleEdit = (employee) => {
    setName(employee.name || "");
    setPhone(employee.phone || "");
    setJobTitle(employee.jobTitle || "");
    setUsername(employee.username || "");
    setPassword("");
    setEditingId(employee.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // حذف موظف
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "هل أنت متأكد من حذف هذا الموظف؟"
    );

    if (!confirmed) return;

    setEmployees((prev) =>
      prev.filter((employee) => employee.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }

    setMessage("تم حذف الموظف بنجاح");
  };

  // تفعيل أو إيقاف الحساب
  const toggleEmployeeStatus = (id) => {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === id
          ? {
              ...employee,
              isActive: employee.isActive === false,
            }
          : employee
      )
    );
  };

  // البحث
  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    return (
      employee.name?.toLowerCase().includes(searchValue) ||
      employee.phone?.includes(searchValue) ||
      employee.username?.toLowerCase().includes(searchValue) ||
      employee.jobTitle?.toLowerCase().includes(searchValue)
    );
  });

  const activeEmployees = employees.filter(
    (employee) => employee.isActive !== false
  ).length;

  const inactiveEmployees = employees.length - activeEmployees;

  return (
    <div className={styles.employeesPage} dir="rtl">
      {/* عنوان الصفحة */}
      <div className={styles.pageHeader}>
        <div>
          <h2>إدارة الموظفين</h2>
          <p>إضافة الموظفين وإدارة حساباتهم وصلاحيات الدخول</p>
        </div>

        <div className={styles.employeeCount}>
          إجمالي الموظفين: {employees.length}
        </div>
      </div>

      {/* إحصائيات الموظفين */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span>إجمالي الموظفين</span>
          <strong>{employees.length}</strong>
        </div>

        <div className={styles.statCard}>
          <span>الحسابات النشطة</span>
          <strong className={styles.activeNumber}>
            {activeEmployees}
          </strong>
        </div>

        <div className={styles.statCard}>
          <span>الحسابات الموقوفة</span>
          <strong className={styles.inactiveNumber}>
            {inactiveEmployees}
          </strong>
        </div>
      </div>

      {/* فورم الموظف */}
      <form className={styles.employeeForm} onSubmit={handleSubmit}>
        <div className={styles.formHeader}>
          <div>
            <h3>
              {editingId ? "تعديل بيانات الموظف" : "إضافة موظف جديد"}
            </h3>
            <p>
              أدخل بيانات الموظف لإنشاء حساب يستطيع استخدامه للدخول
              للنظام
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              className={styles.cancelButton}
              onClick={resetForm}
            >
              <X size={17} />
              إلغاء التعديل
            </button>
          )}
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>اسم الموظف *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="أدخل اسم الموظف"
            />
          </div>

          <div className={styles.formGroup}>
            <label>رقم الهاتف</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="أدخل رقم الهاتف"
            />
          </div>

          <div className={styles.formGroup}>
            <label>الوظيفة</label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="مثلاً: مسؤول ميزان"
            />
          </div>

          <div className={styles.formGroup}>
            <label>اسم المستخدم *</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="اسم المستخدم لتسجيل الدخول"
            />
          </div>

          <div className={styles.formGroup}>
            <label>
              كلمة المرور {editingId ? "(اختياري)" : "*"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                editingId
                  ? "اتركها فارغة للاحتفاظ بكلمة المرور"
                  : "أدخل كلمة المرور"
              }
            />
          </div>
        </div>

        {message && (
          <p className={styles.message}>{message}</p>
        )}

        <button type="submit" className={styles.addButton}>
          {editingId ? <Pencil size={18} /> : <Plus size={19} />}
          {editingId ? "حفظ التعديلات" : "إضافة الموظف"}
        </button>
      </form>

      {/* قائمة الموظفين */}
      <div className={styles.employeeList}>
        <div className={styles.listHeader}>
          <div>
            <h3>الموظفون المسجلون</h3>
            <p>إدارة حسابات الموظفين المسجلة في النظام</p>
          </div>

          <div className={styles.searchBox}>
            <Search size={18} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث بالاسم أو الهاتف أو المستخدم"
            />
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <p className={styles.emptyMessage}>
            لا يوجد موظفون لعرضهم
          </p>
        ) : (
          <div className={styles.tableWrapper}>
            <table>
              <thead>
                <tr>
                  <th>اسم الموظف</th>
                  <th>رقم الهاتف</th>
                  <th>الوظيفة</th>
                  <th>اسم المستخدم</th>
                  <th>حالة الحساب</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => {
                  const isActive = employee.isActive !== false;

                  return (
                    <tr key={employee.id}>
                      <td>{employee.name}</td>

                      <td>{employee.phone || "غير مسجل"}</td>

                      <td>{employee.jobTitle || "غير محدد"}</td>

                      <td>{employee.username || "غير مسجل"}</td>

                      <td>
                        <span
                          className={
                            isActive
                              ? styles.activeBadge
                              : styles.inactiveBadge
                          }
                        >
                          {isActive ? "نشط" : "موقوف"}
                        </span>
                      </td>

                      <td>
                        <div className={styles.actions}>
                          <button
                            type="button"
                            className={styles.editButton}
                            title="تعديل"
                            onClick={() => handleEdit(employee)}
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            className={
                              isActive
                                ? styles.statusButton
                                : styles.activateButton
                            }
                            title={
                              isActive
                                ? "إيقاف الحساب"
                                : "تفعيل الحساب"
                            }
                            onClick={() =>
                              toggleEmployeeStatus(employee.id)
                            }
                          >
                            {isActive ? (
                              <UserX size={17} />
                            ) : (
                              <UserCheck size={17} />
                            )}
                          </button>

                          <button
                            type="button"
                            className={styles.deleteButton}
                            title="حذف"
                            onClick={() => handleDelete(employee.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Employees;
