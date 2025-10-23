import { Body3, Heading2 } from "~/components/ui/typography";

import { Suspense } from "react";
import TodoList from "./_component/todoList";
import SearchAndFilter from "./_component/searchAndFilter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import TestTodosList from "./testTodoList";

type Props = {};

const ToDo = (props: Props) => {
  return (
    <>
      <main className="container mx-auto max-w-4xl">
        <Card className="shadow-none rounded-none border-0 md:border md:rounded-2xl ">
          <CardHeader>
            <CardTitle>
              <Heading2 className="text-3xl font-[600] tracking-tight">
                To Do List
              </Heading2>
            </CardTitle>
            <CardDescription className="">
              <Body3 className="text-muted-foreground max-w-md ">
                Keep track of your tasks, set priorities, and stay organized.
              </Body3>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* <Suspense fallback={<Skeleton className="h-10 w-full" />}>
              <SearchAndFilter />
            </Suspense> */}

            <Suspense
              fallback={
                <div className="space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              }
            >
              {/* <TodoList /> */}
              <TestTodosList />
            </Suspense>
          </CardContent>
        </Card>
      </main>
    </>
  );
};

export default ToDo;
