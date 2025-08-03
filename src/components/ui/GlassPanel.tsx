"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassPanel({
  children,
  className = "",
  hover = true
}: GlassPanelProps) {
  return (
    <motion.div
      className={`glass-panel p-6 ${hover ? "hover:shadow-cosmic" : ""} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -4 } : {}}
      data-oid="6fm52:4">

      {children}
    </motion.div>);

}