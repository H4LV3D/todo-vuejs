import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Body3, Heading3 } from "~/components/ui/typography";
import { project } from "~/constants/project";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${project.name} | Page Not Found` },
    {
      name: "description",
      content:
        "It seems like the page you are looking for does not exist or has been moved.",
    },
  ];
}

export default function NotFound() {
  return (
    <div className="w-full h-full min-h-[80vh] flex items-center justify-center px-4">
      <div className="flex flex-col items-center justify-center text-center bg-neutral-100 dark:bg-neutral-900 rounded-xl p-8 lg:p-10 max-w-lg min-h-[20rem] ">
        <Heading3 className="">Page Not Found</Heading3>
        <Body3 className="max-w-md mt-2 text-gray-600">
          This page could not be found.It seems like the page you are looking
          for does not exist or has been moved. Please check the URL or return
          to the homepage.
        </Body3>
        <Link to="/todos" className=" inline-block ">
          <Button variant={"default"} size={"lg"} className="mt-6">
            Go back
          </Button>
        </Link>
      </div>
    </div>
  );
}
