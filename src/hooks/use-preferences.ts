import { useCallback, useEffect, useState } from "react";

type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem("meridian-theme") as Theme | null;
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const next = stored ?? prefers;
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      window.localStorage.setItem("meridian-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  return { theme, toggle };
}

const STEPS = [17, 19, 21];

export function useTextSize() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const stored = Number(window.localStorage.getItem("meridian-textsize") ?? 0);
    setStep(stored);
    document.documentElement.style.fontSize = `${STEPS[stored] ?? 17}px`;
  }, []);

  const set = useCallback((next: number) => {
    setStep(next);
    window.localStorage.setItem("meridian-textsize", String(next));
    document.documentElement.style.fontSize = `${STEPS[next] ?? 17}px`;
  }, []);

  return { step, set };
}
