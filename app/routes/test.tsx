import React, { useState } from "react";
import { Body3, Heading2 } from "~/components/ui/typography";
import { Button } from "~/components/ui/button";
import { project } from "~/constants/project";
import type { Route } from "./+types/home";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${project.name} | To Do's` },
    { name: "description", content: project.description.slice(0, 90) },
  ];
}

export default function Test() {
  const [crash, setCrash] = useState(false);

  if (crash) {
    // ✅ This error will be caught by ErrorBoundary
    throw new Error("This is a test error to simulate a crash.");
  }

  return (
    <>
      <main className="container mx-auto max-w-4xl">
        <Card className="shadow-none rounded-none border-0 md:border md:rounded-2xl min-h-[80vh] ">
          <CardHeader>
            <CardTitle>
              <Heading2 className="text-3xl font-[600] tracking-tight">
                Test Page
              </Heading2>
            </CardTitle>
            <CardDescription className="">
              <Body3 className="text-muted-foreground max-w-md ">
                This page is designed to test the error boundary functionality.
              </Body3>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Body3 className="max-w-md">
              This test page was created to simulate a crash instance of the app
              and show the error boundary in action. If you see this page, it
              means the app is working correctly and the error boundary is
              functioning as expected.
            </Body3>

            <Button
              variant="default"
              size="lg"
              className=""
              onClick={() => setCrash(true)}
            >
              Trigger Error
            </Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
