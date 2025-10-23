"use client";

import React, { useEffect, useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { BASE_URLS } from "~/config/axios";

export default function ClientBaseUrlSelector() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("BASE_URL_ID") || BASE_URLS[0].id;
    setSelectedId(stored);
  }, []);

  const handleChange = (value: string) => {
    localStorage.setItem("BASE_URL_ID", value);
    setSelectedId(value);
    window.location.reload();
  };

  if (selectedId === null) return <span className="text-sm">Loading...</span>;

  return (
    <Select value={selectedId} onValueChange={handleChange}>
      <SelectTrigger id="base-url" className="w-full max-w-[15rem]">
        <SelectValue placeholder="Choose a base URL" />
      </SelectTrigger>
      <SelectContent>
        {BASE_URLS.map(({ id, source }) => (
          <SelectItem key={id} value={id}>
            {source}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
