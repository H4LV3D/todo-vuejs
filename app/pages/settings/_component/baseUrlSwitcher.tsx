import { Label } from "@/components/ui/label";
import { Heading5, Body3 } from "~/components/ui/typography";
import { Suspense } from "react";
import ClientBaseUrlSelector from "./urlselector";
import { Skeleton } from "~/components/ui/skeleton";

export default function BaseUrlSwitcher() {
  return (
    <div className="space-y-3 md:space-y-0 grid grid-cols-1 md:grid-cols-2">
      <div>
        <Label htmlFor="base-url" className="block space-y-1 max-w-xs">
          <Heading5>Base URL</Heading5>
          <Body3 className="text-neutral-600 !font-[400] !text-sm pt-0.5">
            Note: Changing the base URL will cause a full app reload.
          </Body3>
        </Label>
      </div>

      <div className="space-y-1 flex flex-col items-center justify-center">
        <Suspense
          fallback={
            <Skeleton className="h-10 w-full max-w-[15rem] rounded-md" />
          }
        >
          <ClientBaseUrlSelector />
        </Suspense>
      </div>
    </div>
  );
}
