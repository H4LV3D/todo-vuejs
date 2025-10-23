"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "Todos", href: "/todos" },
    { name: "Settings", href: "/settings" },
    { name: "Test", href: "/test" },
    { name: "404", href: "/not-found" },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[300px] sm:w-[320px] space-y-6 p-6  "
      >
        <SheetTitle className="text-3xl font-semibold tracking-tighter text-brand-purple-dark ">
          Menu
        </SheetTitle>
        <SheetDescription className="sr-only">Navigation Menu</SheetDescription>

        <div className="space-y-2 w-full ">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setOpen(false)}
              className="div block w-full "
            >
              <Button
                variant="ghost"
                size="lg"
                className="w-full justify-start "
                key={link.name}
              >
                {link.name}
              </Button>
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
