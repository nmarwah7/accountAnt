// Trail.jsx
import { useEffect } from "react";

export default function Trail() {
  useEffect(() => {
    const handleMouseMove = e => {
      const dot = document.createElement("div");
      dot.className = "ant";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 800);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null;
}
