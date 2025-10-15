import { useEffect, useState } from "react";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.theme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  };

  return (
    <header className="relative flex-col justify-center ">
      <div className="flex justify-end m-4 md:m-8">
        <svg
          onClick={toggleDarkMode}
          className={`size-8 cursor-pointer transition-opacity ${darkMode ? "opacity-0 hidden" : "opacity-100"}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
          />
        </svg>

        <svg
          onClick={toggleDarkMode}
          className={`size-8 text-white cursor-pointer transition-opacity ${darkMode ? "opacity-100" : "opacity-0 hidden"}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-5 px-6 md:px-16">
        <h1 className="text-4xl font-bold font-serif mx-10 dark:text-white">The creative crew</h1>
        <div className="flex flex-col justify-center mx-16 my-6">
          <h2 className="font-bold text-2xl dark:text-gray-200">Who we are</h2>
          <p className="text-lg dark:text-gray-300">
            We are team of creatively diverse, driven, innovative individuals working in various locations from the world
          </p>
        </div>
      </div>
    </header>
  );
}
