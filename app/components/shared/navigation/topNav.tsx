import BrandLogo from "../brandLogo/brandLogo";
import { Link, useLocation } from "react-router";
import { Button } from "~/components/ui/button";
import ThemeIconSwitch from "~/pages/settings/_component/themeSwitcher";
import MobileSidebar from "./mobileNav";
import { lazy, Suspense } from "react";
import { Skeleton } from "~/components/ui/skeleton";

type Props = {};

const TopNavigation = (props: Props) => {
  const navMenu = [
    { name: "Todos", href: "/todos" },
    { name: "Settings", href: "/settings" },
    { name: "Test", href: "/test" },
    { name: "404", href: "/not-found" },
  ];

  const location = useLocation();

  // ✅ Dynamically import ThemeIconSwitch
  const ThemeIconSwitch = lazy(
    () => import("~/pages/settings/_component/themeSwitcher")
  );

  return (
    <>
      <nav className="min-h-12 py-2.5 flex items-center justify-between border-b border-border ">
        <div className="flex items-center w-full space-x-8 ">
          <BrandLogo />

          <div className="space-x-0 hidden md:block ">
            {navMenu.map((item) => (
              <Link key={item.name} to={item.href} className=" ">
                <Button
                  variant={
                    location.pathname.includes(item.href) ? "default" : "ghost"
                  }
                  size={"lg"}
                  className=""
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4 ml-auto">
          <Suspense
            fallback={<Skeleton className="size-12 rounded-lg animate-pulse" />}
          >
            <ThemeIconSwitch />
          </Suspense>

          <MobileSidebar />
        </div>
      </nav>
    </>
  );
};

export default TopNavigation;
