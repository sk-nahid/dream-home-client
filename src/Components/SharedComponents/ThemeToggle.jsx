import { FaSun, FaMoon } from "react-icons/fa";
import usePreferredTheme from "../../Hooks/usePreferredTheme";

export default function ThemeToggle() {
  const [theme, setTheme] = usePreferredTheme()

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute(
      "data-theme",
      newTheme === "light" ? "dream-home-light" : "dream-home-dark"
    );
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center p-2 rounded-full bg-primary text-primary-content shadow hover:scale-110 transition-transform duration-300"
      title="Toggle Theme"
    >
      {theme === "light" ? <FaMoon size={20} /> : <FaSun size={20} />}
    </button>
  );
}
