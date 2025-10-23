import type { Route } from "./+types/home";
import HomePage from "../pages/home/page";
import { project } from "~/constants/project";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${project.name} | To Do's` },
    { name: "description", content: project.description.slice(0, 90) },
  ];
}

export default function Home() {
  return <HomePage />;
}
