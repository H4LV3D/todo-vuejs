import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface Props {
  count?: number;
}

export default function TodoItemSkeleton({ count = 1 }: Props) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card
          key={i}
          className={cn(
            "transition-all shadow-none hover:shadow-sm bg-white dark:bg-dark-150"
          )}
        >
          <CardContent className="relative p-4">
            <div className="absolute -top-1 left-4">
              <Skeleton className="size-5 rounded-sm animate-pulse" />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex-1 min-w-0 space-y-2 pt-1.5">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-2/3 animate-pulse" />
                  <Skeleton className="h-3 w-1/3 animate-pulse" />
                </div>
                <Skeleton className="h-5 w-24 rounded-full animate-pulse" />
              </div>

              <div className="flex items-center space-x-2">
                <Skeleton className="h-10 w-10 rounded-md animate-pulse" />
                <Skeleton className="h-10 w-10 rounded-md animate-pulse" />
                <Skeleton className="h-10 w-10 rounded-md animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
