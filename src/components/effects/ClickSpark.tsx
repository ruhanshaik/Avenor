import { useEffect } from "react";

export default function ClickSpark() {
  useEffect(() => {
    const COLOR = "#6366f1";
    const COUNT = 8;
    const RADIUS = 30;

    const handler = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const container = document.createElement("div");
      container.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:9999;`;
      document.body.appendChild(container);
      for (let i = 0; i < COUNT; i++) {
        const angle = (i / COUNT) * Math.PI * 2;
        const dx = Math.cos(angle) * RADIUS;
        const dy = Math.sin(angle) * RADIUS;
        const s = document.createElement("span");
        s.style.cssText = `position:absolute;width:6px;height:6px;border-radius:999px;background:${COLOR};transform:translate(-50%,-50%);transition:transform .5s cubic-bezier(.2,.7,.3,1),opacity .5s ease;`;
        container.appendChild(s);
        requestAnimationFrame(() => {
          s.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`;
          s.style.opacity = "0";
        });
      }
      setTimeout(() => container.remove(), 600);
    };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);
  return null;
}
