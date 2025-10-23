"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, X } from "lucide-react";
import { useTodoStore } from "@/hooks/useTodoStore";

export default function SearchAndFilter() {
  const { searchTerm, setSearchTerm, filter, setFilter } = useTodoStore();
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setSearchTerm(localSearchTerm);
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [localSearchTerm, setSearchTerm]);

  const clearSearch = () => {
    setLocalSearchTerm("");
    setSearchTerm("");
  };

  const filters = [
    { key: "all", label: "All Tasks" },
    { key: "completed", label: "Completed" },
    { key: "incomplete", label: "Incomplete" },
  ] as const;

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        {/* Search Input */}
        <div className="relative w-full md:w-3/5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search todos by title..."
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
            className="pl-10 pr-10"
            aria-label="Search todos"
          />
          {localSearchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="w-full md:w-2/5 md:justify-end flex">
          <Tabs
            value={filter}
            onValueChange={(value) =>
              setFilter(value as (typeof filters)[number]["key"])
            }
            className="w-full md:w-auto"
          >
            <TabsList>
              {filters.map((f) => (
                <TabsTrigger key={f.key} value={f.key}>
                  {f.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
