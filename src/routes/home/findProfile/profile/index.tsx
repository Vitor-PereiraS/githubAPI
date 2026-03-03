import { useParams } from "react-router-dom";
import * as userService from "../../../../service/usuarioGit-service";
import ProfileDetailsCard from "../../../../components/profileDetailsCard";
import "./style.css";
import { useEffect, useState } from "react";
import type { UsuarioGitDTO } from "../../../../models/usuarioGit";

export default function Profile() {
  const params = useParams();

  const [user, setUser] = useState<UsuarioGitDTO>();

  useEffect(() => {
    userService
      .findByName(String(params.name))
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error.response.data);
        setUser(undefined);
      });
  }, [params.name]);

  return (
    <>
      {user ? (
        <ProfileDetailsCard user={user} />
      ) : (
        <section className="git-container">
          <h2 className="git-error-profile">Erro ao buscar usuário</h2>
        </section>
      )}
    </>
  );
}
