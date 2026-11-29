'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TeamCarousel } from '@/components/blocks/team-carousel';
import { ChatKitPanelWithTools } from '@/components/blocks/chatkit-panel-with-tools';
import { Employee, fallbackEmployeeData } from '@/data/employee-data';

export default function ChatKitUIManipulationPage() {
  const [employees, setEmployees] = useState<Employee[]>(fallbackEmployeeData);
  const [selectedDisplayOrder, setSelectedDisplayOrder] = useState<number | null>(null);
  const currentDisplayOrderRef = useRef<number | null>(null);

  // Fetch employees on mount
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("/api/employees");
        const data = await response.json();

        if (response.ok && data.success && data.data && data.data.length > 0) {
          setEmployees(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch employees, using fallback data:", error);
      }
    };

    fetchEmployees();
  }, []);

  // Sort employees by display_order descending
  const sortedEmployees = [...employees].sort((a, b) => b.display_order - a.display_order);

  const handleHighlightMember = useCallback((displayOrder: number) => {
    console.log('Highlighting member with display_order:', displayOrder);
    setSelectedDisplayOrder(displayOrder);
    currentDisplayOrderRef.current = displayOrder;
  }, []);

  const handleClearHighlight = useCallback(() => {
    console.log('Clearing highlight');
    setSelectedDisplayOrder(null);
  }, []);

  const handleSelectMember = useCallback((displayOrder: number) => {
    // Toggle selection on manual click
    setSelectedDisplayOrder(prev => prev === displayOrder ? null : displayOrder);
    currentDisplayOrderRef.current = displayOrder;
  }, []);

  const handleNavigateCarousel = useCallback((direction: 'next' | 'previous') => {
    const currentIdx = sortedEmployees.findIndex(e => e.display_order === currentDisplayOrderRef.current);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const newIdx = direction === 'next'
      ? (baseIdx + 1) % sortedEmployees.length
      : (baseIdx - 1 + sortedEmployees.length) % sortedEmployees.length;
    const newDisplayOrder = sortedEmployees[newIdx].display_order;
    currentDisplayOrderRef.current = newDisplayOrder;
    setSelectedDisplayOrder(newDisplayOrder);
  }, [sortedEmployees]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                ChatKit UI Manipulation Demo
              </h1>
              <p className="text-sm text-muted-foreground">
                Ask the AI to highlight team members in the carousel
              </p>
            </div>
            <a
              href="/"
              className="text-sm text-primary hover:underline"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </header>

      {/* Main Content - Stacked Layout */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* ChatKit Panel */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ChatKitPanelWithTools
            employees={sortedEmployees}
            onHighlightMember={handleHighlightMember}
            onClearHighlight={handleClearHighlight}
            onNavigateCarousel={handleNavigateCarousel}
            seamlessMode={true}
          />
        </motion.div>

        {/* Team Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <TeamCarousel
            employees={sortedEmployees}
            selectedDisplayOrder={selectedDisplayOrder}
            onSelectMember={handleSelectMember}
            onNavigate={handleNavigateCarousel}
          />
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-4 rounded-lg border border-primary/20 bg-primary/5"
        >
          <h3 className="text-sm font-semibold text-primary mb-2">
            How it works
          </h3>
          <ul className="text-sm text-foreground/70 space-y-1">
            <li>• The AI has access to client tools that can manipulate the carousel</li>
            <li>• <code className="text-xs bg-muted px-1 py-0.5 rounded">highlight_avatar</code> - Highlights and navigates to a specific team member</li>
            <li>• <code className="text-xs bg-muted px-1 py-0.5 rounded">clear_avatar_highlight</code> - Clears the current selection</li>
            <li>• <code className="text-xs bg-muted px-1 py-0.5 rounded">get_available_avatars</code> - Lists all team members</li>
            <li>• <code className="text-xs bg-muted px-1 py-0.5 rounded">navigate_carousel</code> - Moves to next/previous member</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
