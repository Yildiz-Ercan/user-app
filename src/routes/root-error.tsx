import { isRouteErrorResponse, useRouteError } from "react-router";
import { Link } from "react-router";

export default function RootErrorRoute() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status}: ${error.statusText}`
    : "Ein unerwarteter Fehler ist aufgetreten.";

  return (
    <main>
      <h1>Ups, etwas ist schiefgelaufen</h1>
      <p>{message}</p>
      <Link to="/">Zurück zur Startseite</Link>
    </main>
  );
}
