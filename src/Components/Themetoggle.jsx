import { useEffect } from "react";
import { useMyContext } from "../Provider/usecontext";
import { CiDark } from "react-icons/ci";
import { MdLightMode } from "react-icons/md";
const Themetoggle = () => {
  const { theme, setTheme } = useMyContext();
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div>
      <button
        className="w-10 h-10 rounded-full flex items-center justify-center
             bg-slate-100 dark:bg-slate-800
             text-slate-700 dark:text-yellow-400
             hover:scale-110 transition-all duration-300"
      >
        {theme === "dark" ? (
          <MdLightMode size={22} onClick={() => setTheme("light")} />
        ) : (
          <CiDark size={22} onClick={() => setTheme("dark")} />
        )}
      </button>
    </div>
  );
};

export default Themetoggle;
