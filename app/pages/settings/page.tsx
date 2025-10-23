import React from "react";
import { Body3, Heading2 } from "~/components/ui/typography";
import BaseUrlSwitcher from "./_component/baseUrlSwitcher";
import { ThemeSwitcher } from "./_component/themeSwitcher";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "~/components/ui/card";
import { Suspense } from "react";
import { Skeleton } from "~/components/ui/skeleton";
import IntegrateApps from "./_component/IntegrateApps";

type Props = {};

const Page = (props: Props) => {
  return (
    <>
      <main className="container mx-auto max-w-4xl">
        <Card className="shadow-none rounded-none border-0 md:border md:rounded-2xl md:pb-16 min-h-[80vh] ">
          <CardHeader>
            <CardTitle>
              <Heading2 className="text-3xl font-[600] tracking-tight">
                Settings
              </Heading2>
            </CardTitle>
            <CardDescription className="">
              <Body3 className="text-muted-foreground">
                Adjust preferences and configurations for your account.
              </Body3>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Suspense
              fallback={
                <div className="space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              }
            >
              <div className="space-y-4 md:space-y-6  ">
                <div className="border-b border-border py-8 px-4 md:px-6 ">
                  <BaseUrlSwitcher />
                </div>
                <div className="border-b border-border py-8 px-4 md:px-6 ">
                  <ThemeSwitcher />
                </div>
                <div className=" py-6 px-4 md:px-6 ">
                  <IntegrateApps />
                </div>
              </div>
            </Suspense>
          </CardContent>
        </Card>
      </main>
    </>
  );
};

export default Page;
