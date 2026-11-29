"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChatKitPanelWithTools } from "@/components/blocks/chatkit-panel-with-tools";
import { Employee, fallbackEmployeeData } from "@/data/employee-data";
import { Heading } from "@/components/ui/heading";
import BrandScrollerWrapper from "@/app/components/brand-scroller-wrapper";
import { TextRotate } from "@/components/ui/text-rotate";

const rotatingChannels = ["Website", "WhatsApp", "Instagram", "Telegram"];

/**
 * The wired hero: copy on the left, the live ChatKit panel on the right.
 * The panel gates itself behind its own email form (seamlessMode), so the
 * hero carries no separate capture form. Employees are fetched for the
 * chat's tools even though no carousel is rendered here.
 */
export default function HeroChatDemoWrapper() {
  const [employees, setEmployees] = useState<Employee[]>(fallbackEmployeeData);
  const [userEmail, setUserEmail] = useState("");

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

  const sortedEmployees = [...employees].sort((a, b) => b.display_order - a.display_order);

  return (
    <div className="flex min-h-screen items-center justify-center p-4 md:p-12 pt-16 md:pt-12 pb-8 md:pb-16">
      <div className="w-full">
        <div className="relative flex flex-col border border-primary/30 rounded-lg">
          <div className="absolute left-3 top-3 h-6 w-px bg-primary/80 pointer-events-none z-10" />
          <div className="absolute left-3 top-3 h-px w-6 bg-primary/80 pointer-events-none z-10" />
          <div className="absolute right-4 bottom-4 h-6 w-px bg-primary/80 pointer-events-none z-10" />
          <div className="absolute right-4 bottom-4 h-px w-6 bg-primary/80 pointer-events-none z-10" />

          <main className="relative z-10 grid w-full grid-cols-1 gap-8 p-4 pt-12 pb-12 md:p-12 md:pt-20 md:pb-20 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-6 md:space-y-8 pt-6 md:pt-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Heading level="h1" weight="light">
                  <span className="font-extrabold">Add an AI receptionist to</span>{" "}
                  <TextRotate
                    texts={rotatingChannels}
                    rotationInterval={2500}
                    staggerDuration={0.02}
                    mainClassName="inline-flex overflow-hidden font-extrabold text-primary"
                  />{" "}
                  <span className="font-extrabold">in under 30 minutes today</span>
                </Heading>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-sm text-foreground/50"
              >
                No monthly fee. Pay-as-you-go credits that never expire. Bring your own AI key.
              </motion.p>
            </div>

            {/* The chat IS the hero demo — its own email form reveals it. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center justify-center min-h-0"
            >
              <div className="w-full">
                <ChatKitPanelWithTools
                  employees={sortedEmployees}
                  seamlessMode={true}
                  userEmail={userEmail}
                  onEmailSubmit={(email) => setUserEmail(email)}
                />
              </div>
            </motion.div>
          </main>

          {/* Channels the receptionist deploys to — closes the hero frame. */}
          <div className="relative z-10 pb-8">
            <BrandScrollerWrapper />
          </div>
        </div>
      </div>
    </div>
  );
}
