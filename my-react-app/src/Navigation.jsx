import { useState } from "react";
import "./Navigation.css";

const links = ["Home", "About", "Skills", "Project", "Contact"];

function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="logo">
        <img src="/assests/logo.img.jpeg"alt="Logo" />
        <span>MAGESHWARAN</span>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>

      <ul className={open ? "nav-links show" : "nav-links"}>
        {links.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
