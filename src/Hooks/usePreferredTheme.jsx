import { useEffect, useState } from "react";

export default function usePreferredTheme() {
   const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute(
        "data-theme",
        savedTheme === "light" ? "dream-home-light" : "dream-home-dark"
      );
    } else {
      // fallback to device preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initialTheme = prefersDark ? "dark" : "light";
      setTheme(initialTheme);
      document.documentElement.setAttribute(
        "data-theme",
        initialTheme === "light" ? "dream-home-light" : "dream-home-dark"
      );
    }

    // Optional: listen to device preference changes
    const handler = (e) => {
      if (!localStorage.getItem("theme")) {
        const newTheme = e.matches ? "dark" : "light";
        setTheme(newTheme);
        document.documentElement.setAttribute(
          "data-theme",
          newTheme === "light" ? "dream-home-light" : "dream-home-dark"
        );
      }
    };
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", handler);

    return () => {
      window.matchMedia("(prefers-color-scheme: dark)").removeEventListener("change", handler);
    };
  }, []);

  // Function to toggle and save theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute(
      "data-theme",
      newTheme === "light" ? "dream-home-light" : "dream-home-dark"
    );
  };

  return [theme, toggleTheme];
}