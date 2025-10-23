import type { Route } from "./+types/home";
import HomePage from "../pages/home/page";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ZapTasks | To Do's" },
    { name: "description", content: "List all To Do's with Quick Actions" },
  ];
}

export default function Home() {
  return <HomePage />;
}
