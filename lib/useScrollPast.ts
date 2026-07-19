"use client";

import { useEffect, useState } from "react";

/** true cuando el scroll pasó `fraction` del alto de viewport. */
export function useScrollPast(fraction = 0.7): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > window.innerHeight * fraction);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [fraction]);
  return past;
}
