import { useParams } from "react-router-dom";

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

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const job = id ? jobsData[id] : null;

  if (!job) {
    return (
      <div className="container py-5">
        <h2>Métier introuvable</h2>
        <p>Le métier demandé n'existe pas.</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">{job.title}</h1>
      <p className="lead">{job.description}</p>

      <img
        src={job.image}
        alt={job.title}
        className="img-fluid rounded shadow mb-4"
        style={{ maxHeight: "300px", objectFit: "cover" }}
      />

      <h3 className="mt-5 mb-3">Compétences & Technologies</h3>

      <div className="row g-4">
        {job.skills.map((skill, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow h-100">
              <img
                src={skill.image}
                className="card-img-top"
                alt={skill.name}
                style={{ height: "180px", objectFit: "contain" }}
              />
              <div className="card-body">
                <h5>{skill.name}</h5>
                <p>{skill.description}</p>

                {skill.video && (
                  <a
                    href={skill.video}
                    target="_blank"
                    className="btn btn-outline-primary w-100"
                  >
                    Voir la vidéo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
