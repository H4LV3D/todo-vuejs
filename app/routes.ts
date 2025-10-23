import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./layouts/pageLayout.tsx", [
    index("routes/home.tsx"),

    ...prefix("todos", [
      index("pages/todos/page.tsx"),
      route(":todoId", "pages/todos/todo.tsx"),
    ]),

    route("/settings", "routes/settings.tsx"),
    route("/test", "routes/test.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig;
