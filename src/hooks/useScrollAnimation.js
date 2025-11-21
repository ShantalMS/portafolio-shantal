import { useEffect } from "react";

export default function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    function show() {
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("visible");
        }
      });
    }

    show();
    window.addEventListener("scroll", show);

    return () => window.removeEventListener("scroll", show);
  }, []);
}
