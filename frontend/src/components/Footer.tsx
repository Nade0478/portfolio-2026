export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1">
          © {new Date().getFullYear()} Nadège — Portfolio personnel
        </p>

        <p className="small mb-0">
          Développé avec React, TypeScript, Bootstrap & Laravel
        </p>
      </div>
    </footer>
  );
}
