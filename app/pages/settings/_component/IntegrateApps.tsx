"use client";

import { Label } from "@/components/ui/label";
import { Body3, Heading5 } from "~/components/ui/typography";
import {
  faSlack,
  faGithub,
  faJira,
  faGoogleDrive,
  faMedium,
  faTrello,
  faMicrosoft,
  faMeta,
  faGoogle,
  faHashnode,
  faFacebook,
  faTwitter,
  faDropbox,
  faArtstation,
  faLinkedin,
  faReddit,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function IntegrateApps() {
  const APPS: {
    id: string;
    title: string;
    icon: any;
    color: string;
  }[] = [
    { id: "slack", title: "Slack", icon: faSlack, color: "text-[#611f69]" },
    { id: "github", title: "GitHub", icon: faGithub, color: "text-black" },
    { id: "jira", title: "Jira", icon: faJira, color: "text-[#0052CC]" },
    {
      id: "google-drive",
      title: "Drive",
      icon: faGoogleDrive,
      color: "text-[#4285F4]",
    },
    { id: "medium", title: "Medium", icon: faMedium, color: "text-black" },
    { id: "trello", title: "Trello", icon: faTrello, color: "text-[#0079BF]" },
    {
      id: "microsoft",
      title: "Teams",
      icon: faMicrosoft,
      color: "text-[#6264A7]",
    },
    { id: "meta", title: "Meta", icon: faMeta, color: "text-[#2D8CFF]" },
    {
      id: "google-calendar",
      title: "Calendar",
      icon: faGoogle,
      color: "text-[#4285F4]",
    },
    {
      id: "hashnode",
      title: "Hashnode",
      icon: faHashnode,
      color: "text-[#273347]",
    },
    {
      id: "artstation",
      title: "Artstation",
      icon: faArtstation,
      color: "text-[#7B68EE]",
    },
    {
      id: "facebook",
      title: "Facebook",
      icon: faFacebook,
      color: "text-[#1877F3]",
    },
    {
      id: "twitter",
      title: "Twitter",
      icon: faTwitter,
      color: "text-[#1DA1F2]",
    },
    {
      id: "dropbox",
      title: "Dropbox",
      icon: faDropbox,
      color: "text-[#0061FF]",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      icon: faLinkedin,
      color: "text-[#0077B5]",
    },
    {
      id: "reddit",
      title: "Reddit",
      icon: faReddit,
      color: "text-[#FF4500]",
    },
  ];

  return (
    <div className="space-y-3 md:space-y-0 grid grid-cols-1 md:grid-cols-2  ">
      <div className="flex items-center ">
        <Label htmlFor="integrations" className="block space-y-1 max-w-xs">
          <Heading5>Integrate Apps</Heading5>
          <Body3 className="text-neutral-600 !font-[400] !text-sm pt-0.5">
            Connect your favorite apps to enhance your workflow and automate
            tasks which also saves you time.
          </Body3>
        </Label>
      </div>

      <div className=" flex flex-col items-center justify-center">
        <div className="grid grid-cols-4 gap-4 w-full max-w-xs ">
          {APPS.map((app) => (
            <div
              key={app.id}
              className="aspect-square flex items-center justify-center"
            >
              <a
                href={`https://${app.id}.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg hover:bg-dark dark:hover:bg-white transition-colors ease-in-out w-full h-full flex flex-col items-center justify-center duration-200"
              >
                <FontAwesomeIcon
                  icon={app.icon}
                  size="2x"
                  className={`text-black dark:text-white group-hover:scale-110 group-hover:text-white dark:group-hover:text-black transition-transform`}
                />
                {/* <span className="text-xs mt-2">{app.title}</span> */}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
