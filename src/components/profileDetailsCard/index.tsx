import type { UsuarioGitDTO } from "../../models/usuarioGit";
import "./style.css";

type Props = {
  user: UsuarioGitDTO
}

export default function Profile({user}: Props) {
  return (
    <section className="git-container git-section-Profile">
      <div>
        <img
          src={user.avatar_url}
          alt={user.name}
        />
      </div>
      <div className="git-container-info">
        <h4>
          <b>Informações</b>
        </h4>
        <div className="git-info">
          <div className="git-infos">
            <b>Perfil:</b> <a href={user.html_url}>{user.html_url}</a>
          </div>
          <div className="git-infos">
            <b>Seguidores:</b> {user.followers}
          </div>
          <div className="git-infos">
            <b>Localidade:</b> {user.location}
          </div>
          <div className="git-infos">
            <b>Nome:</b> {user.name}
          </div>
        </div>
      </div>
    </section>
  );
}
