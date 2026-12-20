
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../../context/context";
import styles from "./NewInvoice.module.css";

// قائمة اختيار مخصصة بدل select المتصفح
function CustomSelect({
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedOption = options.find(
    (option) => String(option.id) === String(value)
  );

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  return (
    <div
      className={styles.selectWrapper}
      ref={selectRef}
    >
      <button
        type="button"
        className={`${styles.selectButton} ${
          disabled ? styles.selectDisabled : ""
        }`}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        disabled={disabled}
        aria-expanded={isOpen}
      >
        <span className={!selectedOption ? styles.selectPlaceholder : ""}>
          {selectedOption ? selectedOption.name : placeholder}
        </span>

        <span className={`${styles.selectArrow} ${isOpen ? styles.selectArrowOpen : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && !disabled && (
        <div className={styles.selectDropdown}>
          {options.length > 0 ? (
            options.map((option) => (
              <button
                type="button"
                key={option.id}
                className={`${styles.selectOption} ${
                  String(option.id) === String(value)
                    ? styles.selectedOption
                    : ""
                }`}
                onClick={() => {
                  onChange(String(option.id));
                  setIsOpen(false);
                }}
              >
                {option.name}
              </button>
            ))
          ) : (
            <p className={styles.selectEmpty}>لا توجد اختيارات متاحة</p>
          )}
        </div>
      )}
    </div>
  );
}

function NewInvoice() {
  const navigate = useNavigate();

  const {
    customers,
    vehicles,
    paperTypes,
    employees,
    setVehicles,
    invoices,
    setInvoices,
  } = useData();

  // حالات الفاتورة
  const [selectedPaperTypeId, setSelectedPaperTypeId] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const [invoiceDate, setInvoiceDate] = useState(getTodayDate());

  // حالات إضافة عربية جديدة
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [newVehicleNumber, setNewVehicleNumber] = useState("");
  const [newVehicleType, setNewVehicleType] = useState("");
  const [vehicleError, setVehicleError] = useState("");

  const [loadedWeight, setLoadedWeight] = useState("");
  const [emptyWeight, setEmptyWeight] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [invoiceMessage, setInvoiceMessage] = useState(null);

  // التحقق من صحة الأوزان
  const hasBothWeights = loadedWeight !== "" && emptyWeight !== "";

  const weightError =
    hasBothWeights && Number(emptyWeight) > Number(loadedWeight)
      ? "الوزن الفارغ لا يمكن أن يكون أكبر من الوزن المحمّل"
      : "";

  // حساب الوزن الصافي
  const netWeight =
    hasBothWeights && !weightError
      ? Number(loadedWeight) - Number(emptyWeight)
      : "";

  // حساب إجمالي الفاتورة
  const totalAmount =
    netWeight !== "" &&
    unitPrice !== "" &&
    Number(unitPrice) > 0 &&
    !weightError
      ? netWeight * Number(unitPrice)
      : "";

  const priceError =
    unitPrice !== "" && Number(unitPrice) <= 0
      ? "سعر الكيلو يجب أن يكون أكبر من صفر"
      : "";

  // عند اختيار نوع ورقيات جديد
  function handlePaperTypeChange(value) {
    setSelectedPaperTypeId(value);
    setCustomerSearch("");
    setSelectedCustomerId("");
    setSelectedVehicleId("");
  }

  // العملاء المرتبطون بنوع الورقيات المختار
  const filteredCustomers = customers.filter((customer) => {
    const hasPaperType = customer.paperTypeIds?.some(
      (id) => String(id) === String(selectedPaperTypeId)
    );

    const matchesSearch =
      customer.name?.toLowerCase().includes(customerSearch.toLowerCase()) ||
      customer.phone?.includes(customerSearch);

    return hasPaperType && matchesSearch;
  });

  // العميل المختار
  const selectedCustomer = customers.find(
    (customer) => String(customer.id) === String(selectedCustomerId)
  );

  // العربيات الخاصة بالعميل المختار
  const customerVehicles = vehicles.filter(
    (vehicle) =>
      String(vehicle.customerId) === String(selectedCustomerId)
  );

  // إضافة عربية جديدة للعميل المختار
  function handleAddVehicle(e) {
    e.preventDefault();

    const vehicleNumber = newVehicleNumber.trim();
    const vehicleType = newVehicleType.trim();

    if (!vehicleNumber || !vehicleType) {
      setVehicleError("من فضلك أدخل رقم العربية ونوعها");
      return;
    }

    const vehicleExists = vehicles.some(
      (vehicle) =>
        vehicle.vehicleNumber.trim().toLowerCase() ===
        vehicleNumber.toLowerCase()
    );

    if (vehicleExists) {
      setVehicleError("هذه العربية مسجلة بالفعل");
      return;
    }

    const newVehicle = {
      id: Date.now(),
      vehicleNumber,
      vehicleType,
      customerId: Number(selectedCustomerId),
    };

    setVehicles((prev) => [...prev, newVehicle]);

    setSelectedVehicleId(String(newVehicle.id));

    setNewVehicleNumber("");
    setNewVehicleType("");
    setVehicleError("");
    setShowVehicleForm(false);
  }

  function handleSaveInvoice() {
    setInvoiceMessage(null);

    if (!selectedPaperTypeId) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك اختر نوع الورقيات",
      });
      return;
    }

    if (!selectedEmployeeId) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك اختر الموظف المسؤول عن الفاتورة",
      });
      return;
    }

    if (!selectedCustomerId) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك اختر العميل",
      });
      return;
    }

    if (!selectedVehicleId) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك اختر العربية",
      });
      return;
    }

    if (
      loadedWeight === "" ||
      emptyWeight === "" ||
      weightError ||
      Number(loadedWeight) < 0 ||
      Number(emptyWeight) < 0
    ) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك أدخل أوزان صحيحة",
      });
      return;
    }

    if (
      unitPrice === "" ||
      Number(unitPrice) <= 0 ||
      priceError
    ) {
      setInvoiceMessage({
        type: "error",
        message: "من فضلك أدخل سعر كيلو صحيح",
      });
      return;
    }

    const customer = customers.find(
      (item) => String(item.id) === String(selectedCustomerId)
    );

    const vehicle = vehicles.find(
      (item) => String(item.id) === String(selectedVehicleId)
    );

    const paperType = paperTypes.find(
      (item) => String(item.id) === String(selectedPaperTypeId)
    );

    const employee = employees.find(
      (item) => String(item.id) === String(selectedEmployeeId)
    );

    if (!customer || !vehicle || !paperType || !employee) {
      setInvoiceMessage({
        type: "error",
        message: "بيانات العميل أو العربية أو الورقيات غير صحيحة",
      });
      return;
    }

    if (String(vehicle.customerId) !== String(customer.id)) {
      setInvoiceMessage({
        type: "error",
        message: "العربية غير مرتبطة بالعميل المختار",
      });
      return;
    }

    const lastInvoiceNumber = invoices.reduce(
      (max, invoice) =>
        Math.max(max, Number(invoice.invoiceNumber) || 0),
      0
    );

    const invoiceNumber = lastInvoiceNumber + 1;

    const newInvoice = {
      id: Date.now(),
      invoiceNumber,
      date: invoiceDate,

      paperTypeId: paperType.id,
      paperTypeName: paperType.name,

      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone || "",

      employeeId: employee.id,
      employeeName: employee.name,

      vehicleId: vehicle.id,
      vehicleNumber: vehicle.vehicleNumber,
      vehicleType: vehicle.vehicleType,

      loadedWeight: Number(loadedWeight),
      emptyWeight: Number(emptyWeight),
      netWeight: Number(netWeight),

      unitPrice: Number(unitPrice),
      totalAmount: Number(totalAmount),

      paymentMethod: "cash",
      status: "saved",
    };

    setInvoices((prev) => [...prev, newInvoice]);

    navigate(`/invoices/${newInvoice.id}`, {
      state: { autoPrint: true },
    });
  }

  // تجهيز الاختيارات
  const paperTypeOptions = paperTypes
    .filter((type) => type.isActive)
    .map((type) => ({
      id: type.id,
      name: type.name,
    }));

  const employeeOptions = employees.map((employee) => ({
    id: employee.id,
    name: employee.name,
  }));

  const vehicleOptions = customerVehicles.map((vehicle) => ({
    id: vehicle.id,
    name: vehicle.vehicleNumber,
  }));

  return (
    <div className={styles.invoicePage}>
      <div className={styles.pageHeader}>
        <div>
          <h2>فاتورة شراء جديدة</h2>
          <p>تسجيل عملية شراء ورقيات جديدة</p>
        </div>
      </div>

      {/* بيانات الفاتورة */}
      <div className={styles.invoiceCard}>
        <div className={styles.cardHeader}>
          <h3>بيانات الفاتورة</h3>
          <span>فاتورة جديدة</span>
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>نوع الورقيات</label>

            <CustomSelect
              value={selectedPaperTypeId}
              onChange={handlePaperTypeChange}
              options={paperTypeOptions}
              placeholder="اختر نوع الورقيات"
            />
          </div>

          <div className={styles.formGroup}>
            <label>تاريخ الفاتورة</label>

            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>الموظف المسؤول</label>

            <CustomSelect
              value={selectedEmployeeId}
              onChange={setSelectedEmployeeId}
              options={employeeOptions}
              placeholder="اختر الموظف المسؤول"
            />
          </div>
        </div>
      </div>

      {/* بيانات العميل والعربية */}
      <div className={`${styles.invoiceCard} ${styles.customerInvoiceCard}`}>
        <div className={styles.cardHeader}>
          <h3>بيانات العميل والعربية</h3>
          <span>اختيار العميل</span>
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>ابحث عن العميل</label>

            <div className={styles.searchContainer}>
              <input
                type="text"
                placeholder={
                  selectedPaperTypeId
                    ? "اكتب اسم العميل أو رقم تليفونه"
                    : "اختر نوع الورقيات أولاً"
                }
                value={customerSearch}
                onChange={(e) => {
                  setCustomerSearch(e.target.value);
                  setSelectedCustomerId("");
                  setSelectedVehicleId("");
                }}
                disabled={!selectedPaperTypeId}
              />

              {customerSearch.trim() !== "" && !selectedCustomerId && (
                <div className={styles.suggestionList}>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer) => (
                      <button
                        type="button"
                        key={customer.id}
                        className={styles.suggestionItem}
                        onClick={() => {
                          setSelectedCustomerId(String(customer.id));
                          setCustomerSearch(customer.name);
                          setSelectedVehicleId("");
                        }}
                      >
                        <span>{customer.name}</span>
                        <small>{customer.phone}</small>
                      </button>
                    ))
                  ) : (
                    <p className={styles.noResults}>
                      لا يوجد عميل مطابق لعملية البحث
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>رقم العربية</label>

            <CustomSelect
              value={selectedVehicleId}
              onChange={setSelectedVehicleId}
              options={vehicleOptions}
              placeholder="اختر العربية"
              disabled={!selectedCustomerId}
            />

            <button
              type="button"
              className={styles.addVehicleButton}
              disabled={!selectedCustomerId}
              onClick={() => {
                setVehicleError("");
                setShowVehicleForm(true);
              }}
            >
              + إضافة عربية جديدة
            </button>
          </div>

          <div className={styles.formGroup}>
            <label>رقم تليفون العميل</label>

            <input
              type="tel"
              placeholder="رقم تليفون العميل"
              value={selectedCustomer?.phone || ""}
              readOnly
            />
          </div>

          <div className={styles.formGroup}>
            <label>عنوان العميل</label>

            <input
              type="text"
              placeholder="عنوان العميل"
              value={selectedCustomer?.address || ""}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* إضافة عربية جديدة */}
      {showVehicleForm && (
        <div className={styles.vehicleForm}>
          <h3>إضافة عربية جديدة</h3>

          <p>العميل: {selectedCustomer?.name}</p>

          <form onSubmit={handleAddVehicle}>
            <div className={styles.formGroup}>
              <label>رقم العربية</label>

              <input
                type="text"
                value={newVehicleNumber}
                onChange={(e) => setNewVehicleNumber(e.target.value)}
                placeholder="أدخل رقم العربية"
              />
            </div>

            <div className={styles.formGroup}>
              <label>نوع العربية</label>

              <input
                type="text"
                value={newVehicleType}
                onChange={(e) => setNewVehicleType(e.target.value)}
                placeholder="مثلاً: نقل ثقيل"
              />
            </div>

            {vehicleError && (
              <p className={styles.vehicleError}>{vehicleError}</p>
            )}

            <div className={styles.vehicleActions}>
              <button type="submit">حفظ العربية</button>

              <button
                type="button"
                onClick={() => {
                  setShowVehicleForm(false);
                  setVehicleError("");
                }}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}

      {/* بيانات الوزن */}
      <div className={styles.invoiceCard}>
        <div className={styles.cardHeader}>
          <h3>بيانات الوزن</h3>
          <span>الوزن بالكيلوجرام</span>
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>الوزن المحمل</label>

            <input
              type="number"
              min="0"
              placeholder="وزن العربية بالورقيات"
              value={loadedWeight}
              onChange={(e) => setLoadedWeight(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>الوزن الفارغ</label>

            <input
              type="number"
              min="0"
              placeholder="وزن العربية بدون الورقيات"
              value={emptyWeight}
              onChange={(e) => setEmptyWeight(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>الوزن الصافي</label>

            <input
              type="text"
              value={netWeight === "" ? "" : `${netWeight} كجم`}
              placeholder="يُحسب تلقائيًا"
              readOnly
            />
          </div>

          {weightError && (
            <p className={styles.weightError}>{weightError}</p>
          )}
        </div>
      </div>

      {/* الحسابات المالية */}
      <div className={`${styles.invoiceCard} ${styles.mainInvoiceCard}`}>
        <div className={styles.cardHeader}>
          <h3>الحسابات المالية</h3>
          <span>الدفع نقدي</span>
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>سعر الكيلو (جنيه)</label>

            <input
              type="number"
              min="0"
              placeholder="أدخل سعر الكيلو"
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
            />
          </div>

          {priceError && (
            <p className={styles.weightError}>{priceError}</p>
          )}

          <div className={styles.formGroup}>
            <label>إجمالي الفاتورة (جنيه)</label>

            <input
              type="text"
              value={
                totalAmount === ""
                  ? ""
                  : totalAmount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
              }
              placeholder="يُحسب تلقائيًا"
              readOnly
            />
          </div>
        </div>
      </div>

      {invoiceMessage && (
        <p
          className={
            invoiceMessage.type === "success"
              ? styles.invoiceSuccess
              : styles.weightError
          }
        >
          {invoiceMessage.message}
        </p>
      )}

      {/* أزرار الفاتورة */}
      <div className={styles.invoiceActions}>
        <button
          type="button"
          className={styles.saveButton}
          onClick={handleSaveInvoice}
        >
          طباعة الفاتورة
        </button>

        <button className={styles.previewButton}>
          معاينة الفاتورة
        </button>

        <button className={styles.cancelButton}>
          إلغاء
        </button>
      </div>
    </div>
  );
}

export default NewInvoice;
