import type { Route } from "./types/home";
import Settings from "../pages/settings/page";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ZapTasks | Settings" },
    {
      name: "description",
      content: "Quick Actions, Integrations and preferences.",
    },
  ];
}

export default function Home() {
  return <Settings />;
}
