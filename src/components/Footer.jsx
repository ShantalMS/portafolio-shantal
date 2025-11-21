import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Shantal Karina Marín Sánchez</p>
      <p>Sígueme en Instagram: <a href="https://instagram.com/delicreativa" target="_blank">@delicreativa</a></p>
    </footer>
  );
}
