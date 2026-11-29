"use client";

import * as React from "react";
import { useRef, useState, useCallback, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { useWindowSize } from "@/hooks/guarahooks/use-window-size";

export interface IntegrationNodeDataItem {
  label: string;
  value: string | number;
}

export interface IntegrationNode {
  id: string;
  icon: React.ReactNode;
  title: string;
  /** Optional description text */
  description?: string;
  /** Optional key-value data pairs to display */
  data?: IntegrationNodeDataItem[];
  /** Optional list of items to display */
  list?: string[];
  position: { x: number; y: number };
}

export interface IntegrationConnection {
  from: string;
  to: string;
  label?: string;
}

const NODE_WIDTH = 200;
const DEFAULT_NODE_HEIGHT = 120;
const MOBILE_BREAKPOINT = 640;

function ConnectionLine({
  from,
  to,
  nodes,
  nodeHeights,
  animated = true,
  index = 0,
}: {
  from: string;
  to: string;
  nodes: IntegrationNode[];
  nodeHeights: Record<string, number>;
  animated?: boolean;
  index?: number;
}) {
  const fromNode = nodes.find((n) => n.id === from);
  const toNode = nodes.find((n) => n.id === to);
  if (!fromNode || !toNode) return null;

  const fromHeight = nodeHeights[from] || DEFAULT_NODE_HEIGHT;
  const toHeight = nodeHeights[to] || DEFAULT_NODE_HEIGHT;

  const startX = fromNode.position.x + NODE_WIDTH;
  const startY = fromNode.position.y + fromHeight / 2;
  const endX = toNode.position.x;
  const endY = toNode.position.y + toHeight / 2;

  // Calculate control points for smooth bezier curve
  const cp1X = startX + (endX - startX) * 0.4;
  const cp2X = endX - (endX - startX) * 0.4;

  const path = `M${startX},${startY} C${cp1X},${startY} ${cp2X},${endY} ${endX},${endY}`;
  const gradientId = `beam-gradient-${from}-${to}`;
  const duration = 6 + index * 0.3; // Slower speed

  return (
    <g>
      {/* Static connection line (always visible) */}
      <path
        d={path}
        fill="none"
        className="stroke-primary/40"
        strokeWidth={2}
        strokeLinecap="round"
      />
      {/* Animated beam on top */}
      {animated && (
        <>
          <path
            d={path}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <defs>
            <motion.linearGradient
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              initial={{
                x1: "0%",
                x2: "0%",
                y1: "0%",
                y2: "0%",
              }}
              animate={{
                x1: ["10%", "110%"],
                x2: ["0%", "100%"],
                y1: ["0%", "0%"],
                y2: ["0%", "0%"],
              }}
              transition={{
                duration,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 0.5, // Short pause between beams for higher frequency feel
              }}
            >
              <stop className="[stop-color:hsl(var(--primary))]" stopOpacity="0" />
              <stop className="[stop-color:hsl(var(--primary))]" />
              <stop offset="32.5%" className="[stop-color:hsl(var(--primary))]" />
              <stop offset="100%" className="[stop-color:hsl(var(--primary))]" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </>
      )}
    </g>
  );
}

function IntegrationNodeCard({
  node,
  index,
  onHeightChange,
}: {
  node: IntegrationNode;
  index: number;
  onHeightChange: (height: number) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (cardRef.current) {
      const height = cardRef.current.offsetHeight;
      onHeightChange(height);
    }
  }, [node.description, node.data, node.list, onHeightChange]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      style={{
        position: "absolute",
        left: node.position.x,
        top: node.position.y,
        width: NODE_WIDTH,
      }}
    >
      <Card
        className="group relative overflow-hidden rounded-xl border p-4 backdrop-blur transition-all bg-background/80 hover:shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative space-y-2">
          <div className="flex items-center gap-2">
            <div className="*:size-6">{node.icon}</div>
            <span className="text-xs font-medium truncate">{node.title}</span>
          </div>

          {node.description && (
            <p className="text-[10px] text-muted-foreground line-clamp-2">
              {node.description}
            </p>
          )}

          {node.data && node.data.length > 0 && (
            <div className="space-y-0.5">
              {node.data.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-[10px]"
                >
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {node.list && node.list.length > 0 && (
            <ul className="space-y-0.5 text-[10px] text-muted-foreground">
              {node.list.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-1">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// Mobile vertical card component
function MobileIntegrationNodeCard({
  node,
  index,
}: {
  node: IntegrationNode;
  index: number;
}) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card
        className="group relative overflow-hidden rounded-xl border p-4 backdrop-blur transition-all bg-background/80"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative space-y-2">
          <div className="flex items-center gap-2">
            <div className="*:size-6">{node.icon}</div>
            <span className="text-sm font-medium truncate">{node.title}</span>
          </div>

          {node.description && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {node.description}
            </p>
          )}

          {node.data && node.data.length > 0 && (
            <div className="space-y-0.5">
              {node.data.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {node.list && node.list.length > 0 && (
            <ul className="space-y-0.5 text-xs text-muted-foreground">
              {node.list.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-1">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// Vertical connection line for mobile
function VerticalConnectionLine({
  animated = true,
  index = 0,
}: {
  animated?: boolean;
  index?: number;
}) {
  const gradientId = `vertical-beam-gradient-${index}`;
  const duration = 2 + index * 0.2;

  return (
    <div className="flex justify-center py-1">
      <svg width="2" height="32" className="overflow-visible">
        {/* Static line */}
        <line
          x1="1"
          y1="0"
          x2="1"
          y2="32"
          className="stroke-primary/40"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {/* Animated beam */}
        {animated && (
          <>
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="32"
              stroke={`url(#${gradientId})`}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <defs>
              <motion.linearGradient
                id={gradientId}
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                initial={{ y1: "-100%", y2: "0%" }}
                animate={{ y1: ["0%", "100%"], y2: ["0%", "200%"] }}
                transition={{
                  duration,
                  ease: "linear",
                  repeat: Infinity,
                  repeatDelay: 0.3,
                }}
              >
                <stop offset="0%" className="[stop-color:hsl(var(--primary))]" stopOpacity="0" />
                <stop offset="50%" className="[stop-color:hsl(var(--primary))]" />
                <stop offset="100%" className="[stop-color:hsl(var(--primary))]" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </>
        )}
      </svg>
    </div>
  );
}

export interface IntegrationConnectionsBlockProps {
  nodes: IntegrationNode[];
  connections: IntegrationConnection[];
  title?: string;
  description?: string;
  className?: string;
  animated?: boolean;
}

export function IntegrationConnectionsBlock({
  nodes,
  connections,
  title,
  description,
  className,
  animated = true,
}: IntegrationConnectionsBlockProps) {
  const [nodeHeights, setNodeHeights] = useState<Record<string, number>>({});
  const canvasRef = useRef<HTMLDivElement>(null);
  const { width } = useWindowSize();
  const isMobile = width < MOBILE_BREAKPOINT;

  const contentSize = React.useMemo(() => {
    const maxX = Math.max(...nodes.map((n) => n.position.x + NODE_WIDTH));
    const maxY = Math.max(...nodes.map((n) => n.position.y + DEFAULT_NODE_HEIGHT));
    return { width: maxX + 50, height: maxY + 50 };
  }, [nodes]);

  const handleNodeHeightChange = useCallback((nodeId: string, height: number) => {
    setNodeHeights((prev) => {
      if (prev[nodeId] === height) return prev;
      return { ...prev, [nodeId]: height };
    });
  }, []);

  // For mobile, create a linear order based on connections
  const mobileOrderedNodes = React.useMemo(() => {
    if (!isMobile) return nodes;

    // Build adjacency for topological-like ordering
    const visited = new Set<string>();
    const ordered: IntegrationNode[] = [];

    // Find starting nodes (nodes that are not targets of any connection)
    const targetIds = new Set(connections.map((c) => c.to));
    const startNodes = nodes.filter((n) => !targetIds.has(n.id));

    // BFS to order nodes
    const queue = startNodes.length > 0 ? [...startNodes] : [nodes[0]];

    while (queue.length > 0 && ordered.length < nodes.length) {
      const current = queue.shift()!;
      if (visited.has(current.id)) continue;

      visited.add(current.id);
      ordered.push(current);

      // Add connected nodes to queue
      const nextConnections = connections.filter((c) => c.from === current.id);
      for (const conn of nextConnections) {
        const nextNode = nodes.find((n) => n.id === conn.to);
        if (nextNode && !visited.has(nextNode.id)) {
          queue.push(nextNode);
        }
      }
    }

    // Add any remaining unvisited nodes
    for (const node of nodes) {
      if (!visited.has(node.id)) {
        ordered.push(node);
      }
    }

    return ordered;
  }, [nodes, connections, isMobile]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-border/40 bg-background/5 backdrop-blur-sm p-6",
        className
      )}
    >
      {/* Header */}
      {(title || description) && (
        <div className="mb-6 space-y-2">
          {title && (
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="rounded-full border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-primary"
              >
                Connected
              </Badge>
              <Heading level="h3" className="text-lg">
                {title}
              </Heading>
            </div>
          )}
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}

      {/* Mobile Layout - Vertical Stack */}
      {isMobile ? (
        <div className="space-y-0">
          {mobileOrderedNodes.map((node, index) => (
            <React.Fragment key={node.id}>
              <MobileIntegrationNodeCard node={node} index={index} />
              {index < mobileOrderedNodes.length - 1 && (
                <VerticalConnectionLine animated={animated} index={index} />
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        /* Desktop Layout - Absolute Positioned Canvas */
        <div
          ref={canvasRef}
          className="relative overflow-auto rounded-xl border border-border/30"
          style={{ minHeight: contentSize.height, minWidth: "100%" }}
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Content wrapper */}
          <div
            className="relative"
            style={{ width: contentSize.width, height: contentSize.height }}
          >
            {/* SVG Connections */}
            <svg
              className="absolute inset-0 pointer-events-none"
              style={{ width: contentSize.width, height: contentSize.height }}
            >
              {connections.map((conn, index) => (
                <ConnectionLine
                  key={`${conn.from}-${conn.to}`}
                  from={conn.from}
                  to={conn.to}
                  nodes={nodes}
                  nodeHeights={nodeHeights}
                  animated={animated}
                  index={index}
                />
              ))}
            </svg>

            {/* Nodes */}
            {nodes.map((node, index) => (
              <IntegrationNodeCard
                key={node.id}
                node={node}
                index={index}
                onHeightChange={(height) => handleNodeHeightChange(node.id, height)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Footer Stats */}
      <div className="mt-4 flex flex-wrap items-center gap-4 rounded-lg border border-border/30 px-4 py-2.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="uppercase tracking-[0.15em]">
            {nodes.length} {nodes.length === 1 ? "Integration" : "Integrations"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="uppercase tracking-[0.15em]">
            {connections.length}{" "}
            {connections.length === 1 ? "Connection" : "Connections"}
          </span>
        </div>
      </div>
    </div>
  );
}
