import { useEffect, useState } from 'react';
import { LuSun, LuMoon } from 'react-icons/lu';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle"
      aria-label="Toggle Theme"
      type="button"
    >
      {theme === 'light' ? (
        <LuMoon className="w-5 h-5 text-base-content/70 hover:text-base-content transition-colors" />
      ) : (
        <LuSun className="w-5 h-5 text-warning hover:text-warning/80 transition-colors" />
      )}
    </button>
  );
}

