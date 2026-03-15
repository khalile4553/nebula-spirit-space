import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  email: () => faker.internet?.email?.() || "user@example.com",
  fullName: () => faker.person?.fullName?.() || "John Doe",
  companyName: () => faker.company?.name?.() || "Acme Inc.",
  jobTitle: () => faker.person?.jobTitle?.() || "Manager",
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [lang, setLang] = useState("en");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) navigate("/");
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError(lang === "en" ? "Email and password are required" : "البريد وكلمة المرور مطلوبان");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const mockUser = { id: fake.uuid(), email, role: "user" };
      localStorage.setItem("access_token", "mock-token");
      localStorage.setItem("user", JSON.stringify(mockUser));
      if (remember) localStorage.setItem("remember", "true");
      navigate("/");
    }, 800);
  };

  const texts = {
    en: {
      title: "Welcome back",
      subtitle: "Sign in to your account",
      email: "Email",
      password: "Password",
      remember: "Remember me",
      login: "Sign In",
      noAccount: "Don’t have an account?",
      register: "Register",
      error: "Invalid credentials",
    },
    ar: {
      title: "مرحباً بعودتك",
      subtitle: "سجّل الدخول إلى حسابك",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      remember: "تذكرني",
      login: "تسجيل الدخول",
      noAccount: "ليس لديك حساب؟",
      register: "إنشاء حساب",
      error: "بيانات الدخول غير صحيحة",
    },
  };

  const t = texts[lang];

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter'] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">smartroad-logistics-labs</h1>
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="text-sm px-3 py-1 rounded-2xl bg-white/10 hover:bg-white/20 transition"
          >
            {lang === "en" ? "العربية" : "EN"}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#171923]/60 backdrop-blur-xl rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/10"
        >
          <h2 className="text-2xl font-semibold mb-1">{t.title}</h2>
          <p className="text-gray-300 mb-6">{t.subtitle}</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-2xl px-4 py-2"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#5E6AD2] focus:outline-none transition"
                placeholder="user@example.com"
                dir={lang === "ar" ? "rtl" : "ltr"}
              />
            </div>

            <div className="relative">
              <label className="block text-sm mb-2">{t.password}</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#5E6AD2] focus:outline-none transition pr-12"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-4 top-10 text-gray-400 hover:text-white transition"
              >
                <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-gray-600 bg-transparent text-[#ff6600] focus:ring-[#ff6600]"
                />
                {t.remember}
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-[#ff6600] hover:bg-[#ff6600]/90 text-white font-semibold transition disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Icon name="Loader" className="animate-spin" size={16} />
                  {t.login}
                </span>
              ) : (
                t.login
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-400">
            {t.noAccount}{" "}
            <Link
              to="/register"
              className="text-[#ff6600] hover:underline font-medium"
            >
              {t.register}
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}