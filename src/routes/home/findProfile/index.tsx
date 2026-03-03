import "./style.css"
import Button from "../../../components/button";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FindProfile() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  function handleSearch() {
    if (username.trim() !== "") {
      navigate(`/find/${username}`);
      setUsername("");
    }
  }


  return (
    <main>
      <section className="git-container git-section-findProfile">
        <div>
          <h1>Encontre um perfil Github</h1>
        
          <input type="text" 
          placeholder="Usuário Github"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
            <Button name={"Começar"} onClick={handleSearch} />
        </div>
      </section>
      <Outlet />
    </main>
    );
}
