
import { createContext, useContext, useState } from "react";
import { useData } from "../../context/context";

const AuthContext = createContext(null);

const demoCompanyUser = {
  id: "demo-company",
  username: "company",
  password: "demo123",
  name: "شركة تجريبية",
  role: "company",
};

const adminUser = {
  id: "admin",
  username: "admin",
  password: "admin123",
  name: "مدير النظام",
  role: "admin",
};

export function AuthProvider({ children }) {
  const { employees } = useData();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("paperflow_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (username, password) => {
    // تسجيل دخول الأدمن
    if (
      username === adminUser.username &&
      password === adminUser.password
    ) {
      const loggedUser = {
        id: adminUser.id,
        username: adminUser.username,
        name: adminUser.name,
        role: adminUser.role,
      };

      setUser(loggedUser);
      localStorage.setItem(
        "paperflow_user",
        JSON.stringify(loggedUser)
      );

      return { success: true, user: loggedUser };
    }

    // تسجيل دخول الشركة التجريبية
    if (
      username.trim().toLowerCase() === demoCompanyUser.username &&
      password.trim() === demoCompanyUser.password
    ) {
      const loggedUser = {
        id: demoCompanyUser.id,
        username: demoCompanyUser.username,
        name: demoCompanyUser.name,
        role: demoCompanyUser.role,
      };

      setUser(loggedUser);
      localStorage.setItem(
        "paperflow_user",
        JSON.stringify(loggedUser)
      );

      return { success: true, user: loggedUser };
    }

    // تجهيز بيانات تسجيل الدخول
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedPassword = password.trim();

    // البحث عن الموظف
    const foundEmployee = (employees || []).find(
      (employee) =>
        employee.username?.trim().toLowerCase() === normalizedUsername &&
        employee.password === normalizedPassword
    );

    if (!foundEmployee) {
      return {
        success: false,
        message: "اسم المستخدم أو كلمة المرور غير صحيحة",
      };
    }

    // التأكد أن الحساب نشط
    if (foundEmployee.isActive === false) {
      return {
        success: false,
        message: "هذا الحساب موقوف، يرجى التواصل مع الإدارة",
      };
    }

    const loggedUser = {
      id: foundEmployee.id,
      username: foundEmployee.username,
      name: foundEmployee.name,
      role: "employee",
    };

    setUser(loggedUser);
    localStorage.setItem(
      "paperflow_user",
      JSON.stringify(loggedUser)
    );

    return { success: true, user: loggedUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("paperflow_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
