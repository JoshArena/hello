import logo from "./logo.png";
import "./NavBar.css";
import DecryptedText from "./DecryptedText";


export default function NavBar() {
  return (
    <header className="nav-wrapper">
      <nav className="nav">
        <a href="/" aria-label="Home">
          <img className="nav-logo" src={logo} alt="Logo" />
        </a>

        <ul>
          <li><a href="/contact">
               <DecryptedText text="Contact" />
              </a>
          </li><li><a href="/about">
               <DecryptedText text="About" />
              </a>
          </li>
          <li><a href="/explore">
               <DecryptedText text="Explore" />
              </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
