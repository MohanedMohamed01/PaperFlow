
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext/AuthContext";

import {
  Package,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

import styles from "./Login.module.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const loginAsDemoCompany = () => {
    setError("");
    const result = login("company", "demo123");
    if (!result.success) {
      setError(result.message);
      return;
    }
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const result = login(username, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    if (result.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <div className={styles.loginPage} dir="rtl">
      <div className={styles.loginCard}>

        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Package size={30} />
          </div>

          <h1>Paper Flow</h1>
          <p>نظام إدارة الورقيات</p>
        </div>

        <div className={styles.heading}>
          <h2>مرحباً بعودتك</h2>
          <p>سجل دخولك للمتابعة إلى النظام</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className={styles.formGroup}>
            <label>اسم المستخدم</label>

            <div className={styles.inputWrapper}>
              <User size={19} />

              <input
                type="text"
                placeholder="أدخل اسم المستخدم"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>كلمة المرور</label>

            <div className={styles.inputWrapper}>
              <Lock size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className={styles.eyeButton}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          <button type="submit" className={styles.loginButton}>
            تسجيل الدخول
            <ArrowLeft size={19} />
          </button>

        </form>

        <button
          type="button"
          className={styles.demoButton}
          onClick={loginAsDemoCompany}
        >
          الدخول كشركة للتجربة
        </button>

        <div className={styles.footer}>
          <span>PaperFlow System</span>
          <span>الإصدار 1.0</span>
        </div>

      </div>
    </div>
  );
}

export default Login;
