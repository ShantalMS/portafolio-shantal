import { useEffect } from "react";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import "./App.css";

export default function App() {

  useEffect(() => {
    const toggle = document.getElementById("theme-toggle");

    const changeTheme = () => {
      document.body.classList.toggle("dark");
      toggle.textContent = document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";
    };

    toggle.addEventListener("click", changeTheme);
    return () => toggle.removeEventListener("click", changeTheme);
  }, []);

  return (
    <div>
      <header className="header">
        <img
          src="/mi-foto.jpeg"
          alt="Foto de Shantal"
          className="profile"
        />

        <h1>Shantal Karina Marín Sánchez</h1>
        <p>Desarrolladora • Emprendedora • Creativa</p>
      </header>

      <button id="theme-toggle" className="theme-toggle">🌙</button>

      <About />
      <Projects />
      <Contact />

      <a className="whatsapp-btn" href="https://wa.me/51925269405" target="_blank">
        💬
      </a>
    </div>
  );
}
