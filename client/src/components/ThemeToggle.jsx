import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext.jsx";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="theme-toggle"
    >
      <span
        className="theme-toggle-thumb"
        style={{ transform: isDark ? "translateX(20px)" : "translateX(0)" }}
      >
        {isDark ? <FiMoon size={10} /> : <FiSun size={10} />}
      </span>
    </button>
  );
};

export default ThemeToggle;
