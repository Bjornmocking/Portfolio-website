import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  layout('routes/layout.tsx', [
    index('routes/home.tsx'),
    route('sprints', 'routes/sprints.tsx'),
    route('sprints/:nummer', 'routes/sprint.tsx'),
    route('projecten', 'routes/projecten.tsx'),
    route('projecten/:slug', 'routes/project.tsx'),
    route('leeruitkomsten', 'routes/leeruitkomsten.tsx'),
    route('dagboek', 'routes/dagboek.tsx'),
    route('over-mij', 'routes/over-mij.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig;
