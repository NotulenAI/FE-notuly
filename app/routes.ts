import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes';

export default [
  route('api', 'routes/api.tsx'),
  layout('routes/_layout.tsx', [
    index('routes/home.tsx'),
    route('dashboard', 'routes/dashboard/_index.tsx'),
  ]),
] satisfies RouteConfig;
