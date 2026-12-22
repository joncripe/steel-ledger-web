import { render, screen } from "@testing-library/react";
import { createMemoryRouter, type RouteObject } from "react-router";
import { RouterProvider } from "react-router/dom";
import { expect, test, vi } from "vitest";
import { ErrorPage } from "./ErrorPage.tsx";
import { routes } from "./routes.ts";

function renderAt(path: string, routeObjects: RouteObject[] = routes) {
  const router = createMemoryRouter(routeObjects, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

test("shows the home page at /", async () => {
  renderAt("/");
  await screen.findByRole("heading", { name: "The Steel Ledger" });
});

test("shows a not found page for an unknown path", async () => {
  renderAt("/nope");
  await screen.findByRole("heading", { name: "Page not found" });
});

test("shows a generic error page without the error's details", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  renderAt("/", [
    {
      path: "/",
      ErrorBoundary: ErrorPage,
      Component: () => {
        throw new Error("secret detail");
      },
    },
  ]);

  await screen.findByRole("heading", { name: "Something went wrong" });
  expect(screen.queryByText(/secret detail/)).toBeNull();
});
