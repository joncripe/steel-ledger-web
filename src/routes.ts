import type { RouteObject } from "react-router";
import { ErrorPage } from "./ErrorPage.tsx";
import { Home } from "./Home.tsx";

export const routes: RouteObject[] = [
  {
    ErrorBoundary: ErrorPage,
    children: [{ index: true, Component: Home }],
  },
];
