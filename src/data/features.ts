export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;        // path to SVG in /public/svgs/
  size: 'large' | 'medium' | 'small'; // bento grid sizing
  accentColor: string;
}

export const FEATURES: Feature[] = [
  {
    id: 0,
    title: 'Intelligent Pipeline Automation',
    description:
      'Build self-healing data pipelines that automatically detect schema drift, retry failures, and reroute flows without human intervention.',
    icon: '/svgs/arrow-path.svg',
    size: 'large',
    accentColor: '#FFC801',  // Forsythia
  },
  {
    id: 1,
    title: 'Predictive Analytics Engine',
    description:
      'Leverage transformer-based models to surface trends before they surface. Turn raw telemetry into actionable forecasts.',
    icon: '/svgs/arrow-trending-up.svg',
    size: 'medium',
    accentColor: '#FF9932',  // Deep Saffron
  },
  {
    id: 2,
    title: 'Real-Time Data Orchestration',
    description:
      'Stream millions of events per second through a distributed mesh. Low-latency joins, aggregations, and enrichments at the edge.',
    icon: '/svgs/chart-pie.svg',
    size: 'medium',
    accentColor: '#D9E8E2',  // Mystic Mint
  },
  {
    id: 3,
    title: 'Universal Connector Hub',
    description:
      'Connect to 50+ data sources out of the box. REST, GraphQL, gRPC, webhooks — NeuralFlow speaks every protocol.',
    icon: '/svgs/link.svg',
    size: 'small',
    accentColor: '#FFC801',  // Forsythia
  },
  {
    id: 4,
    title: 'Autonomous Configuration',
    description:
      'AI-driven config management that adapts pipeline parameters based on workload patterns and resource availability.',
    icon: '/svgs/cog-8-tooth.svg',
    size: 'small',
    accentColor: '#FF9932',  // Deep Saffron
  },
  {
    id: 5,
    title: 'Modular Data Blocks',
    description:
      'Compose complex automations from reusable, version-controlled data blocks. Deploy with a single config push.',
    icon: '/svgs/cube-16-solid.svg',
    size: 'small',
    accentColor: '#D9E8E2',  // Mystic Mint
  },
];
