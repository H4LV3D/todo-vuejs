import { createRouter, createWebHistory } from "vue-router";
import PageLayout from "@/layouts/PageLayout.vue";
import Home from "@/pages/Home.vue";
import Todos from "@/pages/Todos.vue";

const routes = [
  {
    path: "/",
    component: PageLayout,
    children: [
      { path: "", name: "home", component: Home },
      { path: "todos", name: "todos", component: Todos },
      {
        path: "/settings",
        name: "settings",
        component: () => import("@/pages/Settings.vue"),
      },
      {
        path: "/test",
        name: "test",
        component: () => import("@/pages/Test.vue"),
      },
      {
        path: "/todos/:id",
        name: "todo",
        component: () => import("@/pages/Todo.vue"),
      },
      {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        component: () => import("@/pages/NotFound.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
