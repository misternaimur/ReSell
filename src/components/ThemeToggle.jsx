"use client";

import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("naisell-theme");
    if (
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      const timer = setTimeout(() => setDark(true), 0);
      document.documentElement.classList.add("dark");
      return () => clearTimeout(timer);
    }
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("naisell-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("naisell-theme", "light");
    }
  };

  return (
    <button
      onClick={toggle}
      className="relative rounded-lg p-2 text-on-surface-variant transition-colors hover:bg-on-surface/5 hover:text-on-surface"
      aria-label="Toggle theme"
    >
      <FontAwesomeIcon icon={dark ? faSun : faMoon} className="h-4 w-4" />
      <span
        className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full ${dark ? "bg-primary" : "bg-transparent"}`}
        aria-hidden="true"
      />
    </button>
  );
}
