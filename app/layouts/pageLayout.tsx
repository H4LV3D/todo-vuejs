import { Outlet } from "react-router";
import TopNavigation from "~/components/shared/navigation/topNav";
import { Toaster } from "sonner";
import { project } from "~/constants/project";
import QueryProvider from "~/provider/queryProvider";
import { ThemeProvider } from "~/provider/themeProvider";

type Props = {};

const PageLayout = (props: Props) => {
  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        storageKey="theme"
        enableColorScheme
        enableSystem
        disableTransitionOnChange
      >
        <QueryProvider>
          <div className="w-full min-h-screen bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4  ">
              <TopNavigation />

              <div className="min-h-[82vh] pt-2 ">
                <Outlet />
              </div>

              <footer className="text-center text-gray-500 text-sm py-2 min-h-22 h-full border-t flex items-center justify-center">
                <p className="flex items-center text-center gap-1">
                  &copy; {new Date().getFullYear()}{" "}
                  <b className="font-[600] text-black dark:text-white ">
                    {project.name}
                  </b>{" "}
                  <span className="hidden md:block">
                    | {project.description.slice(0, 90)}.
                  </span>
                </p>
              </footer>
            </div>
          </div>

          <Toaster
            richColors
            position="top-right"
            toastOptions={{
              classNames: {
                title: "text-[15px] font-[500] capitalize font-raleway ",
                description: "font-raleway ",
              },
            }}
          />
        </QueryProvider>
      </ThemeProvider>
    </>
  );
};

export default PageLayout;
