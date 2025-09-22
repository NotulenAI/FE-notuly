import {
  type RouteConfig,
  index,
  layout,
  route,
  prefix,
} from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [index("routes/home.tsx")]),

  ...prefix("dashboard", [
    layout("components/layout/main-layout.tsx", [
      route("welcome", "components/test.tsx"),
      route("meeting", "components/newMeet.tsx"),
      route("rapat", "components/listMeet.tsx"),
      route("chatbot", "components/chatbot.tsx"),
      route("rapatDetail/:id", "components/meetDetail.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
