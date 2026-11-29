import {
  IntegrationConnectionsBlock,
  type IntegrationNode,
  type IntegrationConnection,
} from "@/components/blocks/integration-connections-block";
import {
  Gemini,
  Replit,
  MagicUI,
  VSCodium,
  MediaWiki,
  GooglePaLM,
} from "@/components/logos";

const exampleNodes: IntegrationNode[] = [
  {
    id: "gemini",
    icon: <Gemini />,
    title: "Google Gemini",
    // Icon & title only - no description, data, or list
    position: { x: 50, y: 80 },
  },
  {
    id: "replit",
    icon: <Replit />,
    title: "Replit",
    description: "Cloud development and deployment platform",
    position: { x: 320, y: 30 },
  },
  {
    id: "magicui",
    icon: <MagicUI />,
    title: "Magic UI",
    data: [
      { label: "Status", value: "Active" },
      { label: "Components", value: 48 },
      { label: "Latency", value: "12ms" },
    ],
    position: { x: 320, y: 180 },
  },
  {
    id: "vscodium",
    icon: <VSCodium />,
    title: "VSCodium",
    list: ["Real-time sync", "Git integration", "Extensions"],
    position: { x: 590, y: 80 },
  },
  {
    id: "mediawiki",
    icon: <MediaWiki />,
    title: "MediaWiki",
    description: "Documentation and knowledge base",
    position: { x: 590, y: 230 },
  },
];

const exampleConnections: IntegrationConnection[] = [
  { from: "gemini", to: "replit" },
  { from: "gemini", to: "magicui" },
  { from: "replit", to: "vscodium" },
  { from: "magicui", to: "mediawiki" },
];

// Second example - simpler linear flow
const linearNodes: IntegrationNode[] = [
  {
    id: "palm",
    icon: <GooglePaLM />,
    title: "Google PaLM",
    description: "Language model processing",
    position: { x: 50, y: 60 },
  },
  {
    id: "replit2",
    icon: <Replit />,
    title: "Replit",
    description: "Execute and test code",
    position: { x: 300, y: 60 },
  },
  {
    id: "gemini2",
    icon: <Gemini />,
    title: "Gemini",
    description: "Final analysis and output",
    position: { x: 550, y: 60 },
  },
];

const linearConnections: IntegrationConnection[] = [
  { from: "palm", to: "replit2" },
  { from: "replit2", to: "gemini2" },
];

export default function ExamplePage() {
  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Integration Connections Demo</h1>
          <p className="text-muted-foreground">
            Visualize how your integrations connect and data flows between them.
          </p>
        </div>

        {/* Complex flow example */}
        <IntegrationConnectionsBlock
          nodes={exampleNodes}
          connections={exampleConnections}
          title="Data Pipeline"
          description="Automated workflow connecting your tools and services"
        />

        {/* Simple linear flow */}
        <IntegrationConnectionsBlock
          nodes={linearNodes}
          connections={linearConnections}
          title="Simple Flow"
          description="A linear data processing pipeline"
        />
      </div>
    </div>
  );
}
