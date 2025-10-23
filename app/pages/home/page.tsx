import {
  Body3,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
} from "~/components/ui/typography";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";
import { Github, ExternalLink, Mail, User } from "lucide-react";

type Props = {};

const Home = (props: Props) => {
  const iconStyles =
    "w-4 h-4 mr-2 text-neutral-500 dark:text-neutral-400 group-hover:!text-black dark:group-hover:!text-white inline-block";

  const projectLinks = [
    {
      label: "Toluwalope Akinkunmi",
      url: "https://github.com/H4LV3D",
      icon: <User className={iconStyles} aria-hidden="true" />,
    },
    {
      label: "Email Address",
      url: "mailto:akinkunmitolulope23@gmail.com",
      icon: <Mail className={iconStyles} aria-hidden="true" />,
    },
    {
      label: "GitHub Link",
      url: "https://github.com/H4LV3D/todo-app-altshool-exam",
      icon: <Github className={iconStyles} aria-hidden="true" />,
    },
    {
      label: "Live Demo",
      url: "https://todo-app-altshool-exam.vercel.app",
      icon: <ExternalLink className={iconStyles} aria-hidden="true" />,
    },
  ];

  return (
    <>
      <main className="container mx-auto max-w-4xl ">
        <Card className="shadow-none rounded-none border-0 md:border md:rounded-2xl md:pb-16 min-h-[80vh] ">
          <CardHeader>
            <CardTitle className="sr-only">Settings</CardTitle>
            <CardDescription className=" sr-only ">
              Adjust preferences and configurations for your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 md:space-y-16 max-w-xl mx-auto p-8 lg:p-10">
            <div className=" ">
              <Heading3 className="">To Do's Manager</Heading3>
              <Body3 className=" mt-2 text-justify ">
                We built this application to help you manage your tasks
                efficiently. Whether it's personal tasks, work-related projects,
                or anything in between, our todo manager is here to streamline
                your workflow and keep you organized.
              </Body3>
              <Link to="/todos" className=" inline-block ">
                <Button variant={"default"} size={"lg"} className="mt-6">
                  Get Started
                </Button>
              </Link>
            </div>

            <div className=" ">
              <Heading5 className="font-[600] ">Coming Soon!</Heading5>
              <ul className="list-disc list-inside mt-4 space-y-2">
                {[
                  "Authentication and user management",
                  "Real-time collaboration features",
                  "Integration with third-party services",
                  "Advanced analytics and reporting",
                ].map((feature, idx) => (
                  <li key={idx} className="">
                    <Body3 className="inline">{feature}</Body3>
                  </li>
                ))}
              </ul>
            </div>

            <div className=" ">
              <Heading5 className="mb-4 font-[600]">Project Links</Heading5>
              <ul className="space-y-3">
                {projectLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-primary hover:underline underline-offset-2 group "
                    >
                      {item.icon}
                      <Body3 className="group-hover:!text-black dark:group-hover:!text-white transition-colors duration-200">
                        {item.label}
                      </Body3>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
};

export default Home;
