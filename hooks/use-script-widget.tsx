'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface ScriptWindow {
  [key: string]: unknown;
}

interface UseScriptWidgetOptions {
  scriptUrl: string;
  globalName: string; // e.g., "Calendly", "Typeform", etc.
  onInit: (node: HTMLElement, globalObj: unknown) => void;
}

interface UseScriptWidgetReturn {
  containerRef: (node: HTMLElement | null) => void;
  isLoaded: boolean;
}

/**
 * Hook for initializing third-party widgets that require:
 * 1. An external script to be loaded
 * 2. A DOM container to be mounted
 *
 * Handles the timing issue where the script may load before/after
 * the container mounts (common with modals).
 *
 * @example
 * const { containerRef, isLoaded } = useScriptWidget({
 *   scriptUrl: "https://assets.calendly.com/assets/external/widget.js",
 *   globalName: "Calendly",
 *   onInit: (node, Calendly) => {
 *     Calendly.initInlineWidget({ url: calendlyUrl, parentElement: node });
 *   },
 * });
 */
export function useScriptWidget({
  scriptUrl,
  globalName,
  onInit,
}: UseScriptWidgetOptions): UseScriptWidgetReturn {
  const containerNodeRef = useRef<HTMLElement | null>(null);
  const [containerMounted, setContainerMounted] = useState(false);
  const initializedRef = useRef(false);

  // Check if script is already loaded (guard for SSR where window is undefined)
  const checkScriptLoaded = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const scriptWindow = window as unknown as ScriptWindow;
    return !!scriptWindow[globalName];
  }, [globalName]);

  const [isLoaded, setIsLoaded] = useState(checkScriptLoaded);

  // Load the script if not already loaded
  useEffect(() => {
    if (isLoaded) return;

    const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
    if (existingScript) {
      // Script tag exists, wait for it to load
      const handleLoad = () => {
        if (checkScriptLoaded()) {
          setIsLoaded(true);
        }
      };
      existingScript.addEventListener('load', handleLoad);
      return () => existingScript.removeEventListener('load', handleLoad);
    }

    // Create and append script
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => setIsLoaded(true);
    document.body.appendChild(script);

    return () => {
      // Don't remove the script on cleanup - it may be needed by other instances
    };
  }, [scriptUrl, isLoaded, checkScriptLoaded]);

  // Initialize widget when both script is loaded and container is mounted
  useEffect(() => {
    const node = containerNodeRef.current;
    if (!isLoaded || !node || !containerMounted || initializedRef.current) return;

    const scriptWindow = window as unknown as ScriptWindow;
    const globalObj = scriptWindow[globalName];

    if (globalObj) {
      initializedRef.current = true;
      // Clear previous content
      node.innerHTML = '';
      onInit(node, globalObj);
    }
  }, [isLoaded, containerMounted, globalName, onInit]);

  // Callback ref to capture the container node
  const containerRef = useCallback((node: HTMLElement | null) => {
    containerNodeRef.current = node;
    initializedRef.current = false; // Reset when container changes
    setContainerMounted(node !== null);
  }, []);

  return { containerRef, isLoaded };
}
