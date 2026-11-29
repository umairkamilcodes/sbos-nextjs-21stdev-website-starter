"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useTheme } from "next-themes";
import { HTMLAttributes, useEffect, useState } from "react";

interface CodeExampleProps extends HTMLAttributes<HTMLDivElement> {
  code: string;
  lightTheme?: string;
  darkTheme?: string;
  className?: string;
  title?: string;
}

/**
 * Formats code by removing leading/trailing whitespace and normalizing indentation
 */
function formatCode(code: string): string {
  if (!code) return "";
  
  // Split into lines
  const lines = code.split('\n');
  
  // Remove empty lines from start and end
  while (lines.length > 0 && lines[0].trim() === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
  
  if (lines.length === 0) return "";
  
  // Find the minimum indentation level (excluding empty lines)
  const indentations = lines
    .filter(line => line.trim().length > 0)
    .map(line => line.match(/^\s*/)?.[0]?.length || 0);
  
  const minIndent = Math.min(...indentations);
  
  // Remove the common indentation from all lines
  const formattedLines = lines.map(line => {
    if (line.trim().length === 0) return '';
    return line.substring(minIndent);
  });
  
  return formattedLines.join('\n');
}

export function CodeExample({
  code,
  lightTheme = "github-light",
  darkTheme = "github-dark",
  className,
  title,
}: CodeExampleProps) {
  const [copied, setCopied] = useState(false);
  const [highlightedCode, setHighlightedCode] = useState("");
  const { theme } = useTheme();
  
  // Format the code to remove unnecessary indentation
  const formattedCode = formatCode(code);

  useEffect(() => {
    async function loadHighlightedCode() {
      try {
        const { codeToHtml } = await import("shiki");
        const highlighted = await codeToHtml(formattedCode, {
          lang: "tsx",
          themes: {
            light: lightTheme,
            dark: darkTheme,
          },
          defaultColor: theme === "dark" ? "dark" : "light",
        });
        setHighlightedCode(highlighted);
      } catch (error) {
        console.error("Error highlighting code:", error);
        setHighlightedCode(`<pre>${formattedCode}</pre>`);
      }
    }

    loadHighlightedCode();
  }, [formattedCode, theme, lightTheme, darkTheme]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formattedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "mx-auto w-full",
        className,
      )}
    >
      <div className="w-full space-y-2">
        {/* Single "tsx" tab */}
        <div className="mb-2 flex items-center justify-between">
          <div className="relative">
            <div className="inline-flex overflow-hidden rounded-md border border-border text-xs">
              <Button
                variant="ghost"
                size="sm"
                className="relative rounded-none bg-background px-3 py-1.5 font-medium text-primary"
              >
                tsx
                <div className="absolute inset-x-0 bottom-0 mx-auto h-0.5 w-[90%] bg-primary" />
              </Button>
            </div>
          </div>
          {title && <span className="text-sm text-muted-foreground">{title}</span>}
        </div>
        
        {/* Code display area */}
        <div className="relative">
          <div className="min-w-0 w-full font-mono">
            {highlightedCode ? (
              <div
                className={`[&>pre]:overflow-x-auto [&>pre]:rounded-md [&>pre]:border [&>pre]:border-border [&>pre]:bg-background/30 [&>pre]:p-4 [&>pre]:px-5 [&>pre]:font-mono [&>pre]:text-sm [&>pre>code]:leading-relaxed [&>pre>code]:block [&>pre>code]:whitespace-pre ${
                  theme === "dark" ? "dark" : "light"
                }`}
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            ) : (
              <pre className="rounded-md border border-border bg-background/30 p-4 px-5 font-mono text-sm">
                <code className="block leading-relaxed whitespace-pre">{formattedCode}</code>
              </pre>
            )}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="absolute top-3 right-3 h-8 w-8 rounded-md bg-background/90 backdrop-blur"
            onClick={copyToClipboard}
            aria-label={copied ? "Copied" : "Copy to clipboard"}
          >
            <span className="sr-only">{copied ? "Copied" : "Copy"}</span>
            <Copy
              className={`h-4 w-4 transition-all duration-300 ${
                copied ? "scale-0" : "scale-100"
              }`}
            />
            <Check
              className={`absolute inset-0 m-auto h-4 w-4 transition-all duration-300 ${
                copied ? "scale-100" : "scale-0"
              }`}
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
