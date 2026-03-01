import "../styles/CV.css";

export default function CV() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Mon CV</h1>

      <div className="text-center mb-4">
        <a href="/cv.pdf" download className="btn btn-primary btn-lg">
          Télécharger mon CV
        </a>
      </div>

      <div className="ratio ratio-4x3 shadow cv-container">
        <iframe src="/cv.pdf" title="CV de Nadège" className="cv-frame" />
      </div>
    </div>
  );
}
