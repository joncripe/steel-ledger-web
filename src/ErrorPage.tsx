import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main>
      <h1>{notFound ? "Page not found" : "Something went wrong"}</h1>
      <Link to="/">Go home</Link>
    </main>
  );
}
