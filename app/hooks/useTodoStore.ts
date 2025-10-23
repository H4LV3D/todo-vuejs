"use client";

import { useState, useEffect, useRef } from "react";
import localforage from "localforage";
import type { FilterType } from "@/types/todo";

const STORAGE_KEY = "todo-store";

interface TodoState {
  searchTerm: string;
  filter: FilterType;
  currentPage: number;
}

const defaultState: TodoState = {
  searchTerm: "",
  filter: "all",
  currentPage: 1,
};

export function useTodoStore() {
  const [state, setState] = useState<TodoState>(defaultState);
  const hydrated = useRef(false); // prevents saving too early
  const [loading, setLoading] = useState(true);

  // Load from storage once on mount
  useEffect(() => {
    localforage.getItem<TodoState>(STORAGE_KEY).then((data) => {
      if (data) setState(data);
      hydrated.current = true;
      setLoading(false);
    });
  }, []);

  // Save to storage after hydration only
  useEffect(() => {
    if (!loading && hydrated.current) {
      localforage.setItem(STORAGE_KEY, state);
    }
  }, [state, loading]);

  const setSearchTerm = (term: string) =>
    setState((prev) => ({ ...prev, searchTerm: term }));

  const setFilter = (filter: FilterType) =>
    setState((prev) => ({ ...prev, filter }));

  const setCurrentPage = (page: number) =>
    setState((prev) => ({ ...prev, currentPage: page }));

  return {
    ...state,
    loading,
    setSearchTerm,
    setFilter,
    setCurrentPage,
  };
}
