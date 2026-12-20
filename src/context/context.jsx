
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem("customers");
    return savedCustomers ? JSON.parse(savedCustomers) : [];
  });

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [vehicles, setVehicles] = useState(() => {
    const savedVehicles = localStorage.getItem("vehicles");
    return savedVehicles ? JSON.parse(savedVehicles) : [];
  });

  const [paperTypes, setPaperTypes] = useState(() => {
    const savedPaperTypes = localStorage.getItem("paperTypes");
    return savedPaperTypes ? JSON.parse(savedPaperTypes) : [];
  });

  const [invoices, setInvoices] = useState(() => {
    const savedInvoices = localStorage.getItem("invoices");
    return savedInvoices ? JSON.parse(savedInvoices) : [];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // إعدادات الشركة
  const [companySettings, setCompanySettings] = useState(() => {
    const savedSettings = localStorage.getItem("companySettings");

    return savedSettings
      ? JSON.parse(savedSettings)
      : {
          companyName: "",
          phone: "",
          address: "",
        };
  });

  // حفظ البيانات
  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem("paperTypes", JSON.stringify(paperTypes));
  }, [paperTypes]);

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(
      "companySettings",
      JSON.stringify(companySettings)
    );
  }, [companySettings]);

  return (
    <DataContext.Provider
      value={{
        customers,
        setCustomers,

        employees,
        setEmployees,

        vehicles,
        setVehicles,

        paperTypes,
        setPaperTypes,

        invoices,
        setInvoices,

        theme,
        setTheme,

        companySettings,
        setCompanySettings,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
