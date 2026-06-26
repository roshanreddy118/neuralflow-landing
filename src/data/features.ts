export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;        // path to SVG in /public/svgs/
  size: 'large' | 'medium' | 'small'; // bento grid sizing
  accentColor: string;
}

// Bento layout: 3-column grid
// Row 1: [span-2 large] [span-1 small]
// Row 2: [span-1 small] [span-1 small] [span-1 small]  ← wait that's 4 total not 6
// 
// Correct 6-card fill for 3-col grid:
// Row 1: [span-2] [span-1]   = 3 cols ✓
// Row 2: [span-1] [span-2]   = 3 cols ✓
// Total: 6 features, 2 rows, no gaps ✓

export const FEATURES: Feature[] = [
  {
    id: 0,
    title: 'Intelligent Pipeline Automation',
    description:
      'Build self-healing data pipelines that automatically detect schema drift, retry failures, and reroute flows without human intervention.',
    icon: '/svgs/arrow-path.svg',
    size: 'large',        // span 2 — row 1 left
    accentColor: '#FFC801',
  },
  {
    id: 1,
    title: 'Predictive Analytics Engine',
    description:
      'Leverage transformer-based models to surface trends before they surface. Turn raw telemetry into actionable forecasts.',
    icon: '/svgs/arrow-trending-up.svg',
    size: 'small',        // span 1 — row 1 right
    accentColor: '#FF9932',
  },
  {
    id: 2,
    title: 'Real-Time Data Orchestration',
    description:
      'Stream millions of events per second through a distributed mesh. Low-latency joins, aggregations, and enrichments at the edge.',
    icon: '/svgs/chart-pie.svg',
    size: 'small',        // span 1 — row 2 left
    accentColor: '#D9E8E2',
  },
  {
    id: 3,
    title: 'Universal Connector Hub',
    description:
      'Connect to 50+ data sources out of the box. REST, GraphQL, gRPC, webhooks — NeuralFlow speaks every protocol.',
    icon: '/svgs/link.svg',
    size: 'large',        // span 2 — row 2 middle+right
    accentColor: '#FFC801',
  },
  {
    id: 4,
    title: 'Autonomous Configuration',
    description:
      'AI-driven config management that adapts pipeline parameters based on workload patterns and resource availability.',
    icon: '/svgs/cog-8-tooth.svg',
    size: 'small',        // span 1 — row 3 left
    accentColor: '#FF9932',
  },
  {
    id: 5,
    title: 'Modular Data Blocks',
    description:
      'Compose complex automations from reusable, version-controlled data blocks. Deploy with a single config push.',
    icon: '/svgs/cube-16-solid.svg',
    size: 'large',        // span 2 — row 3 middle+right
    accentColor: '#D9E8E2',
  },
];
