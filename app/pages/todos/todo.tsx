import { Suspense } from "react";
import TodoDetail from "./_component/todoDetail";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";

interface TodoDetailPageProps {
  params: { id: string };
}

export default function TodoDetailPage({ params }: TodoDetailPageProps) {
  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/todos" className="flex items-center gap-2">
            <Button variant="outline" size="lg" className="">
              <ChevronLeft className="h-4 w-4" />
              All Todos
            </Button>
          </Link>

          <h1 className="text-2xl font-bold">Todo Details</h1>
        </div>

        <Card className="shadow-none ">
          <CardContent className="p-6">
            <Suspense
              fallback={
                <div className="space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-10 w-full" />
                </div>
              }
            >
              <TodoDetail />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
