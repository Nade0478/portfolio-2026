// src/pages/Accueil.tsx
import { Link } from "react-router-dom";
import "./../styles/Accueil.css";

export default function Accueil() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1 className="fw-bold">Nadège</h1>
          <h3 className="text-primary">
            Développeuse Web & Assistante Administrative
          </h3>

          <p className="mt-3">
            Passionnée par le développement web, l’organisation administrative
            et l’accompagnement des usagers, je crée des solutions modernes,
            efficaces et centrées sur l’humain.
          </p>

          <div className="mt-4 d-flex gap-3">
            <Link to="/metiers" className="btn btn-primary btn-lg">
              Voir mes métiers
            </Link>

            <Link to="/cv" className="btn btn-outline-primary btn-lg">
              Voir mon CV
            </Link>
          </div>
        </div>

        <div className="col-md-6 text-center">
          <img
            src="/images/profiles.jpg"
            alt="Photo de Nadège"
            className="img-fluid photo-profil"
          />
        </div>
      </div>
    </div>
  );
}
