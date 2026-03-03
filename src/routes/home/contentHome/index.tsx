import "./style.css";
import Button from "../../../components/button";
import { Link } from "react-router-dom";

export default function ContentHome() {
  return (
    <main>
      <section className="git-container git-section-home">
        <div>
          <h1>Desafio Github API</h1>
          <h2>DevSuperior - Escola de programação</h2>
        </div>
        <div>
          <Link to="/find">
            <Button name={"Começar"} />
          </Link>
        </div>
      </section>
    </main>
  );
}
