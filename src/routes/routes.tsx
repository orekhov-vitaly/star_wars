import About from "../pages/About/About";
import Home from "../pages/Home/Home";
import type { RoutePage } from "./types";

export const routesData: RoutePage[] = [
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
]