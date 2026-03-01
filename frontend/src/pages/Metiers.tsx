import { Link } from "react-router-dom";

type Skill = {
  name: string;
  description: string;
  image: string;
  video?: string; // optionnel
};

type Job = {
  title: string;
  description: string;
  image: string;
  skills: Skill[];
};

const jobsData: Record<string, Job> = {
  "1": {
    title: "Développeuse Web",
    description:
      "Développement d'applications modernes avec Laravel, React, PHP, JavaScript.",
    image: "/images/dev.jpg",
    skills: [
      {
        name: "Laravel",
        description: "API REST, migrations, Eloquent, Auth, Sanctum.",
        image: "/images/laravel.png",
        video: "https://www.youtube.com/watch?v=ImtZ5yENzgE",
      },
      {
        name: "React",
        description: "Composants, hooks, routing, intégration API.",
        image: "/images/react.png",
        video: "https://www.youtube.com/watch?v=bMknfKXIFA8",
      },
      {
        name: "Bootstrap",
        description: "UI responsive, grilles, composants modernes.",
        image: "/images/bootstrap.png",
        video: "https://www.youtube.com/watch?v=4sosXZsdy-s",
      },
    ],
  },

  "2": {
    title: "Assistante Administrative",
    description:
      "Organisation, gestion documentaire, communication professionnelle.",
    image: "/images/admin.jpg",
    skills: [
      {
        name: "Gestion documentaire",
        description: "Classement, archivage, rédaction de documents.",
        image: "/images/docs.png",
      },
      {
        name: "Communication",
        description: "Accueil, rédaction, relation usager.",
        image: "/images/communication.png",
      },
    ],
  },

  "3": {
    title: "Support Client",
    description:
      "Accompagnement, résolution de problèmes, empathie, écoute active.",
    image: "/images/support.jpg",
    skills: [
      {
        name: "Relation client",
        description: "Gestion des demandes, empathie, écoute.",
        image: "/images/client.png",
      },
    ],
  },
};

export default function Metiers() {
  const jobs = Object.entries(jobsData);

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Mes Métiers</h1>

      <div className="row g-4">
        {jobs.map(([id, job]) => (
          <div className="col-md-4" key={id}>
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

                <Link
                  to={`/details/${id}`}
                  className="btn btn-primary w-100"
                >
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
