// src/pages/Jobs.tsx
import { Link } from "react-router-dom";

const jobs = [
  {
    id: 1,
    title: "Développeuse Web",
    description:
      "Création d'applications modernes avec Laravel, React, PHP, JS.",
    image: "/images/dev.jpg",
  },
  {
    id: 2,
    title: "Assistante Administrative",
    description:
      "Gestion documentaire, organisation, communication professionnelle.",
    image: "/images/admin.jpg",
  },
  {
    id: 3,
    title: "Support Client / Relation Usager",
    description:
      "Accompagnement, résolution de problèmes, communication empathique.",
    image: "/images/support.jpg",
  },
];

export default function Jobs() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Mes Métiers</h1>

      <div className="row g-4">
        {jobs.map((job) => (
          <div className="col-md-4" key={job.id}>
            <div className="card shadow h-100">
              <img
                src={job.image}
                className="card-img-top"
                alt={job.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4>{job.title}</h4>
                <p>{job.description}</p>
                <Link to={`/jobs/${job.id}`} className="btn btn-primary w-100">
                  Voir le métier
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
