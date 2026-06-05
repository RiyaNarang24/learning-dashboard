"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Courses",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <nav className="border-b lg:border-b-0 lg:border-r border-zinc-800 p-4 w-full md:w-20 lg:w-64">
      <h2 className="text-xl font-bold">LearnHub</h2>

      <ul className="mt-8 flex gap-4 lg:block lg:space-y-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.name}>
              <button
                onClick={() => setActive(item.name)}
                className="relative flex items-center gap-3 rounded-xl px-3 py-2 w-full"
              >
                {active === item.name && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-xl bg-emerald-500/20"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  />
                )}

                <Icon
                  size={20}
                  className="relative z-10"
                />

                <span className="relative z-10 hidden lg:block">
                  {item.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}