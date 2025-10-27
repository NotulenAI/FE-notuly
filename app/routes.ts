import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),
    //route("dashboard", "routes/dashboard/_index.tsx"),
    ...prefix("dashboard", [
      layout("routes/dashboard/_layout.tsx", [
        index("routes/dashboard/_index.tsx"),
        route("test", "features/dashboard/components/overview.tsx"),
        route("instant-recording", "features/dashboard/components/instant-recording.tsx"),
        route("transcription/:id", "features/dashboard/components/transcription.tsx"),
      ])
    ])
  ])

] satisfies RouteConfig;
