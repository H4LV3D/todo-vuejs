"use client";

import { Moon, Sun, Laptop } from "lucide-react";
import { useTheme } from "next-themes";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Body3, Heading5 } from "~/components/ui/typography";
import { Suspense, useEffect, useState } from "react";
import { Skeleton } from "~/components/ui/skeleton";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Wait until after component mounts to access theme
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Or show a skeleton/icon fallback

  return (
    <div className=" space-y-3 md:space-y-0 grid grid-cols-1 md:grid-cols-2">
      <div className="">
        <Label htmlFor="theme-select" className="block space-y-1.5">
          <Heading5>Select Theme</Heading5>
          <Body3 className="text-muted-foreground !font-[400] max-w-xs ">
            Select the base URL for API requests. This setting will take effect
            after a page reload.
          </Body3>
        </Label>
      </div>

      <div className="flex items-center justify-center ">
        <Suspense
          fallback={
            <Skeleton className="h-10 w-full max-w-[15rem] rounded-md animate-pulse dark:bg-dark-200 " />
          }
        >
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger id="theme-select" className="w-full max-w-[15rem]">
              <SelectValue>
                {theme === "light" && (
                  <span className="flex items-center gap-2">
                    <Sun className="h-4 w-4" /> Light
                  </span>
                )}
                {theme === "dark" && (
                  <span className="flex items-center gap-2">
                    <Moon className="h-4 w-4" /> Dark
                  </span>
                )}
                {theme === "system" && (
                  <span className="flex items-center gap-2">
                    <Laptop className="h-4 w-4" /> System
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">
                <span className="flex items-center gap-2">
                  <Sun className="h-4 w-4" /> Light
                </span>
              </SelectItem>
              <SelectItem value="dark">
                <span className="flex items-center gap-2">
                  <Moon className="h-4 w-4" /> Dark
                </span>
              </SelectItem>
              <SelectItem value="system">
                <span className="flex items-center gap-2">
                  <Laptop className="h-4 w-4" /> System
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </Suspense>
      </div>
    </div>
  );
}

type Props = {
  rounded?: boolean;
  size?: number;
};

const ThemeIconSwitch = ({ rounded, size }: Props) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Wait until after component mounts to access theme
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Or show a skeleton/icon fallback

  return (
    <button
      className={`cursor-pointer w-14 h-12 flex-shrink-0 flex items-center justify-center rounded-md 
        ${rounded && "bg-neutral-50 dark:bg-dark-100 !rounded-full"} 
        hover:bg-neutral-100 hover:dark:bg-dark-150 text-neutral-500 hover:text-black dark:text-dark-500 hover:dark:text-neutral-100`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? (
        <Sun size={size ?? 24} />
      ) : (
        <Moon size={size ?? 24} />
      )}
    </button>
  );
};

export default ThemeIconSwitch;
