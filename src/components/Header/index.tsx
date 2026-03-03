import "./styles.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="git-header">
      <nav className="git-container">
        <Link to="/">
          <h1>Github API</h1>
        </Link>
      </nav>
    </header>
  );
}
