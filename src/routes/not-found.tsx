import "../styles/_not-found.scss";
import { Link } from "react-router";

export default function NotFoundRoute() {
  return (
    <main className="not-found">
      <section className="not-found__card">
        <span className="not-found__code">404</span>
        <h1>Seite nicht gefunden</h1>
        <p>Der angeforderte Pfad existiert nicht.</p>
        <Link to="/" className="not-found__link">
          Zur Startseite
        </Link>
      </section>
    </main>
  );
}
